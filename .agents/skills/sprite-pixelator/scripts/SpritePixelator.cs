using System;
using System.IO;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;

public class SpritePixelator {
    public struct CropBox {
        public int X, Y, Size;
    }

    // Compute tight square union bounding box across one or more aligned images
    // Aligned to bottom-center (great for standing character sprites) or centered (for items/props)
    public static CropBox ComputeUnionCrop(string[] paths, int targetSize, bool alignBottom, int marginPx, int whiteThresh) {
        int gMinX = int.MaxValue, gMinY = int.MaxValue, gMaxX = -1, gMaxY = -1;
        int imgW = 0, imgH = 0;

        foreach (var p in paths) {
            using (var bmp = new Bitmap(p)) {
                imgW = bmp.Width;
                imgH = bmp.Height;
                for (int y = 0; y < bmp.Height; y++) {
                    for (int x = 0; x < bmp.Width; x++) {
                        Color c = bmp.GetPixel(x, y);
                        bool isBg = (c.A < 20) || (c.R >= whiteThresh && c.G >= whiteThresh && c.B >= whiteThresh);
                        if (!isBg) {
                            if (x < gMinX) gMinX = x;
                            if (x > gMaxX) gMaxX = x;
                            if (y < gMinY) gMinY = y;
                            if (y > gMaxY) gMaxY = y;
                        }
                    }
                }
            }
        }

        if (gMaxX < gMinX) {
            return new CropBox { X = 0, Y = 0, Size = Math.Min(imgW, imgH) };
        }

        int bw = gMaxX - gMinX + 1;
        int bh = gMaxY - gMinY + 1;
        int needed = Math.Max(bw, bh) + marginPx * 2;

        // Round up to a clean integer multiple of targetSize when possible (gives crisp N x N block sampling)
        int block = Math.Max(1, (int)Math.Ceiling((double)needed / targetSize));
        int cropSize = block * targetSize;
        if (cropSize > Math.Min(imgW, imgH)) {
            cropSize = Math.Min(imgW, imgH);
        }

        int cx = (gMinX + gMaxX) / 2;
        int cropX = cx - cropSize / 2;
        int cropY;
        if (alignBottom) {
            cropY = Math.Min(imgH, gMaxY + 1) - cropSize;
        } else {
            int cy = (gMinY + gMaxY) / 2;
            cropY = cy - cropSize / 2;
        }

        cropX = Math.Max(0, Math.Min(imgW - cropSize, cropX));
        cropY = Math.Max(0, Math.Min(imgH - cropSize, cropY));
        return new CropBox { X = cropX, Y = cropY, Size = cropSize };
    }

    static bool[,] GetExteriorBgMask(Bitmap bmp, int whiteThresh) {
        int w = bmp.Width, h = bmp.Height;
        bool[,] bg = new bool[w, h];
        Queue<int> q = new Queue<int>();

        Action<int, int> tryEnqueue = (x, y) => {
            if (x < 0 || x >= w || y < 0 || y >= h || bg[x, y]) return;
            Color c = bmp.GetPixel(x, y);
            if (c.A < 20 || (c.R >= whiteThresh && c.G >= whiteThresh && c.B >= whiteThresh)) {
                bg[x, y] = true;
                q.Enqueue(y * w + x);
            }
        };

        for (int x = 0; x < w; x++) { tryEnqueue(x, 0); tryEnqueue(x, h - 1); }
        for (int y = 0; y < h; y++) { tryEnqueue(0, y); tryEnqueue(w - 1, y); }

        while (q.Count > 0) {
            int idx = q.Dequeue();
            int cx = idx % w, cy = idx / w;
            tryEnqueue(cx - 1, cy);
            tryEnqueue(cx + 1, cy);
            tryEnqueue(cx, cy - 1);
            tryEnqueue(cx, cy + 1);
        }
        return bg;
    }

    // Character / item / prop sprite pixelation (preserves crisp black ink & cel-shaded colors)
    public static void PixelateCharacter(string srcPath, string dstPath, int outSize, CropBox crop, int whiteThresh) {
        using (var src = new Bitmap(srcPath)) {
            bool[,] bg = GetExteriorBgMask(src, whiteThresh);
            using (var dst = new Bitmap(outSize, outSize, PixelFormat.Format32bppArgb)) {
                double step = (double)crop.Size / outSize;
                for (int oy = 0; oy < outSize; oy++) {
                    int sy0 = crop.Y + (int)Math.Floor(oy * step);
                    int sy1 = crop.Y + (int)Math.Ceiling((oy + 1) * step);
                    for (int ox = 0; ox < outSize; ox++) {
                        int sx0 = crop.X + (int)Math.Floor(ox * step);
                        int sx1 = crop.X + (int)Math.Ceiling((ox + 1) * step);

                        int total = 0, inkCount = 0, opaqueCount = 0;
                        List<int> rs = new List<int>(), gs = new List<int>(), bs = new List<int>();

                        for (int sy = sy0; sy < sy1; sy++) {
                            for (int sx = sx0; sx < sx1; sx++) {
                                total++;
                                if (sx < 0 || sx >= src.Width || sy < 0 || sy >= src.Height) continue;
                                if (bg[sx, sy]) continue;
                                Color c = src.GetPixel(sx, sy);
                                opaqueCount++;
                                int lum = (c.R * 299 + c.G * 587 + c.B * 114) / 1000;
                                int sat = Math.Max(c.R, Math.Max(c.G, c.B)) - Math.Min(c.R, Math.Min(c.G, c.B));
                                // True black ink is very dark & low-saturation (preserves dark navy/colored fills!)
                                if (lum < 38 && sat < 20) {
                                    inkCount++;
                                } else {
                                    rs.Add(c.R); gs.Add(c.G); bs.Add(c.B);
                                }
                            }
                        }

                        if (total == 0) continue;
                        double inkRatio = (double)inkCount / total;
                        double opRatio = (double)opaqueCount / total;

                        if (inkRatio >= 0.19) {
                            dst.SetPixel(ox, oy, Color.FromArgb(255, 18, 16, 22));
                        } else if (opRatio >= 0.44 && rs.Count > 0) {
                            rs.Sort(); gs.Sort(); bs.Sort();
                            int mid = rs.Count / 2;
                            dst.SetPixel(ox, oy, Color.FromArgb(255, rs[mid], gs[mid], bs[mid]));
                        } else if (inkRatio >= 0.11 && opRatio >= 0.33) {
                            dst.SetPixel(ox, oy, Color.FromArgb(255, 18, 16, 22));
                        } else {
                            dst.SetPixel(ox, oy, Color.FromArgb(0, 0, 0, 0));
                        }
                    }
                }
                dst.Save(dstPath, ImageFormat.Png);
            }
        }
    }

    // Tintable hair mask pixelation (bridges small outline gaps, white/cel-shaded interior + crisp black outline)
    public static void PixelateHairMask(string srcPath, string dstPath, int outSize, CropBox crop, int gapRadius) {
        using (var src = new Bitmap(srcPath)) {
            int w = src.Width, h = src.Height;
            bool[,] ink = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    int lum = (c.R * 299 + c.G * 587 + c.B * 114) / 1000;
                    if (c.A > 20 && lum < 140) ink[x, y] = true;
                }
            }

            // Separable dilation of ink to bridge small hand-drawn outline gaps
            bool[,] tmp = new bool[w, h];
            bool[,] barrier = new bool[w, h];
            for (int y = 0; y < h; y++) {
                int last = -99999;
                for (int x = 0; x < w; x++) { if (ink[x, y]) last = x; if (x - last <= gapRadius) tmp[x, y] = true; }
                last = 99999;
                for (int x = w - 1; x >= 0; x--) { if (ink[x, y]) last = x; if (last - x <= gapRadius) tmp[x, y] = true; }
            }
            for (int x = 0; x < w; x++) {
                int last = -99999;
                for (int y = 0; y < h; y++) { if (tmp[x, y]) last = y; if (y - last <= gapRadius) barrier[x, y] = true; }
                last = 99999;
                for (int y = h - 1; y >= 0; y--) { if (tmp[x, y]) last = y; if (last - y <= gapRadius) barrier[x, y] = true; }
            }

            // Exterior flood-fill around dilated barrier
            bool[,] ext = new bool[w, h];
            Queue<int> q = new Queue<int>();
            Action<int, int> enq = (x, y) => {
                if (x < 0 || x >= w || y < 0 || y >= h || ext[x, y] || barrier[x, y]) return;
                ext[x, y] = true;
                q.Enqueue(y * w + x);
            };
            for (int x = 0; x < w; x++) { enq(x, 0); enq(x, h - 1); }
            for (int y = 0; y < h; y++) { enq(0, y); enq(w - 1, y); }
            while (q.Count > 0) {
                int idx = q.Dequeue();
                int cx = idx % w, cy = idx / w;
                enq(cx - 1, cy); enq(cx + 1, cy); enq(cx, cy - 1); enq(cx, cy + 1);
            }

            // Expand exterior up to gapRadius back to the true ink outline
            bool[,] bg = new bool[w, h];
            int[,] dist = new int[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (ext[x, y]) { bg[x, y] = true; dist[x, y] = 0; q.Enqueue(y * w + x); }
                    else dist[x, y] = 9999;
                }
            }
            int[] dxs = { -1, 1, 0, 0 };
            int[] dys = { 0, 0, -1, 1 };
            while (q.Count > 0) {
                int idx = q.Dequeue();
                int cx = idx % w, cy = idx / w;
                int d = dist[cx, cy];
                if (d >= gapRadius) continue;
                for (int i = 0; i < 4; i++) {
                    int nx = cx + dxs[i], ny = cy + dys[i];
                    if (nx < 0 || nx >= w || ny < 0 || ny >= h || ink[nx, ny] || bg[nx, ny]) continue;
                    bg[nx, ny] = true;
                    dist[nx, ny] = d + 1;
                    q.Enqueue(ny * w + nx);
                }
            }

            using (var dst = new Bitmap(outSize, outSize, PixelFormat.Format32bppArgb)) {
                double step = (double)crop.Size / outSize;
                for (int oy = 0; oy < outSize; oy++) {
                    int sy0 = crop.Y + (int)Math.Floor(oy * step);
                    int sy1 = crop.Y + (int)Math.Ceiling((oy + 1) * step);
                    for (int ox = 0; ox < outSize; ox++) {
                        int sx0 = crop.X + (int)Math.Floor(ox * step);
                        int sx1 = crop.X + (int)Math.Ceiling((ox + 1) * step);
                        int total = 0, inkCount = 0, fillCount = 0;
                        for (int sy = sy0; sy < sy1; sy++) {
                            for (int sx = sx0; sx < sx1; sx++) {
                                total++;
                                if (sx < 0 || sx >= w || sy < 0 || sy >= h) continue;
                                if (ink[sx, sy]) inkCount++;
                                else if (!bg[sx, sy]) fillCount++;
                            }
                        }
                        if (total == 0) continue;
                        if ((double)inkCount / total >= 0.16) {
                            dst.SetPixel(ox, oy, Color.FromArgb(255, 18, 16, 22));
                        } else if ((double)fillCount / total >= 0.44) {
                            // Subtle cel-shading on left/lower curve for depth under multiply tint
                            if (ox < (int)(outSize * 0.44) || oy > (int)(outSize * 0.44)) {
                                dst.SetPixel(ox, oy, Color.FromArgb(255, 228, 226, 238));
                            } else {
                                dst.SetPixel(ox, oy, Color.FromArgb(255, 255, 255, 255));
                            }
                        } else {
                            dst.SetPixel(ox, oy, Color.FromArgb(0, 0, 0, 0));
                        }
                    }
                }

                // Cleanup stray 1px exterior dots + seal any 1px gap in the outline
                for (int pass = 0; pass < 2; pass++) {
                    List<Point> toClear = new List<Point>();
                    for (int y = 1; y < outSize - 1; y++) {
                        for (int x = 1; x < outSize - 1; x++) {
                            Color c = dst.GetPixel(x, y);
                            if (c.A == 0 || c.R <= 100) continue;
                            int trans = 0;
                            if (dst.GetPixel(x - 1, y).A == 0) trans++;
                            if (dst.GetPixel(x + 1, y).A == 0) trans++;
                            if (dst.GetPixel(x, y - 1).A == 0) trans++;
                            if (dst.GetPixel(x, y + 1).A == 0) trans++;
                            if (trans >= 2) toClear.Add(new Point(x, y));
                        }
                    }
                    foreach (var pt in toClear) dst.SetPixel(pt.X, pt.Y, Color.FromArgb(0, 0, 0, 0));
                }
                bool[,] isFill = new bool[outSize, outSize];
                for (int y = 0; y < outSize; y++)
                    for (int x = 0; x < outSize; x++)
                        isFill[x, y] = dst.GetPixel(x, y).A > 0 && dst.GetPixel(x, y).R > 100;
                for (int y = 1; y < outSize - 1; y++) {
                    for (int x = 1; x < outSize - 1; x++) {
                        if (!isFill[x, y]) continue;
                        if (dst.GetPixel(x - 1, y).A == 0 || dst.GetPixel(x + 1, y).A == 0 ||
                            dst.GetPixel(x, y - 1).A == 0 || dst.GetPixel(x, y + 1).A == 0) {
                            dst.SetPixel(x, y, Color.FromArgb(255, 18, 16, 22));
                        }
                    }
                }
                dst.Save(dstPath, ImageFormat.Png);
            }
        }
    }

    // Face expression layer pixelation (preserves thin brows, nose dot, white highlights, tears, blush, mouth interior)
    public static void PixelateFace(string srcPath, string dstPath, int outSize, CropBox crop, int whiteThresh) {
        using (var src = new Bitmap(srcPath)) {
            bool[,] bg = GetExteriorBgMask(src, whiteThresh);
            using (var dst = new Bitmap(outSize, outSize, PixelFormat.Format32bppArgb)) {
                double step = (double)crop.Size / outSize;
                for (int oy = 0; oy < outSize; oy++) {
                    int sy0 = crop.Y + (int)Math.Floor(oy * step);
                    int sy1 = crop.Y + (int)Math.Ceiling((oy + 1) * step);
                    for (int ox = 0; ox < outSize; ox++) {
                        int sx0 = crop.X + (int)Math.Floor(ox * step);
                        int sx1 = crop.X + (int)Math.Ceiling((ox + 1) * step);

                        int total = 0, inkCount = 0, tearCount = 0, blushCount = 0;
                        int mouthRedCount = 0, whiteHighlightCount = 0, irisCount = 0;
                        int rSum = 0, gSum = 0, bSum = 0, otherCount = 0;

                        for (int sy = sy0; sy < sy1; sy++) {
                            for (int sx = sx0; sx < sx1; sx++) {
                                total++;
                                if (sx < 0 || sx >= src.Width || sy < 0 || sy >= src.Height) continue;
                                if (bg[sx, sy]) continue;
                                Color c = src.GetPixel(sx, sy);
                                int lum = (c.R * 299 + c.G * 587 + c.B * 114) / 1000;

                                if (c.B > c.R + 30 && c.B > 130) {
                                    tearCount++;
                                } else if (c.R > 220 && c.G > 175 && c.B > 185 && (c.R - c.G) >= 12) {
                                    blushCount++;
                                } else if (c.R > c.G + 25 && c.R > c.B + 25 && lum < 170) {
                                    mouthRedCount++;
                                    rSum += c.R; gSum += c.G; bSum += c.B; otherCount++;
                                } else if (lum < 95) {
                                    inkCount++;
                                } else if (c.R > 230 && c.G > 230 && c.B > 230) {
                                    whiteHighlightCount++;
                                } else if (lum >= 95 && lum <= 220 && Math.Abs(c.R - c.B) < 35) {
                                    irisCount++;
                                }
                            }
                        }

                        if (total == 0) continue;
                        double inkR = (double)inkCount / total;
                        if ((double)tearCount / total >= 0.11) {
                            dst.SetPixel(ox, oy, Color.FromArgb(255, 92, 168, 245));
                        } else if ((double)mouthRedCount / total >= 0.22) {
                            dst.SetPixel(ox, oy, Color.FromArgb(255, rSum / otherCount, gSum / otherCount, bSum / otherCount));
                        } else if ((double)whiteHighlightCount / total >= 0.22 && inkR < 0.39) {
                            dst.SetPixel(ox, oy, Color.FromArgb(255, 255, 255, 255));
                        } else if ((double)irisCount / total >= 0.27 && inkR < 0.39) {
                            dst.SetPixel(ox, oy, Color.FromArgb(255, 168, 174, 190));
                        } else if (inkR >= 0.14) {
                            dst.SetPixel(ox, oy, Color.FromArgb(255, 18, 16, 22));
                        } else if ((double)blushCount / total >= 0.33) {
                            dst.SetPixel(ox, oy, Color.FromArgb(165, 255, 165, 195));
                        } else {
                            dst.SetPixel(ox, oy, Color.FromArgb(0, 0, 0, 0));
                        }
                    }
                }
                dst.Save(dstPath, ImageFormat.Png);
            }
        }
    }

    // Full-frame background pixelation (no background removal, crisp ink + median color sampling)
    public static void PixelateBackground(string srcPath, string dstPath, int outW, int outH) {
        using (var src = new Bitmap(srcPath))
        using (var dst = new Bitmap(outW, outH, PixelFormat.Format32bppArgb)) {
            double stepX = (double)src.Width / outW;
            double stepY = (double)src.Height / outH;
            for (int oy = 0; oy < outH; oy++) {
                int sy0 = (int)Math.Floor(oy * stepY);
                int sy1 = Math.Min(src.Height, (int)Math.Ceiling((oy + 1) * stepY));
                for (int ox = 0; ox < outW; ox++) {
                    int sx0 = (int)Math.Floor(ox * stepX);
                    int sx1 = Math.Min(src.Width, (int)Math.Ceiling((ox + 1) * stepX));
                    int total = 0, inkCount = 0;
                    List<int> rs = new List<int>(), gs = new List<int>(), bs = new List<int>();
                    for (int sy = sy0; sy < sy1; sy++) {
                        for (int sx = sx0; sx < sx1; sx++) {
                            total++;
                            Color c = src.GetPixel(sx, sy);
                            int lum = (c.R * 299 + c.G * 587 + c.B * 114) / 1000;
                            int sat = Math.Max(c.R, Math.Max(c.G, c.B)) - Math.Min(c.R, Math.Min(c.G, c.B));
                            if (lum < 36 && sat < 20) inkCount++;
                            else { rs.Add(c.R); gs.Add(c.G); bs.Add(c.B); }
                        }
                    }
                    if (total > 0 && (double)inkCount / total >= 0.25) {
                        dst.SetPixel(ox, oy, Color.FromArgb(255, 18, 16, 22));
                    } else if (rs.Count > 0) {
                        rs.Sort(); gs.Sort(); bs.Sort();
                        int mid = rs.Count / 2;
                        dst.SetPixel(ox, oy, Color.FromArgb(255, rs[mid], gs[mid], bs[mid]));
                    }
                }
            }
            dst.Save(dstPath, ImageFormat.Png);
        }
    }

    // Contact sheet generator for visual inspection (scaled nearest-neighbor on dark backdrop)
    public static void MakeContactSheet(string[] spritePaths, string outPath, int cols, int scale) {
        if (spritePaths.Length == 0) return;
        int sw, sh;
        using (var first = new Bitmap(spritePaths[0])) { sw = first.Width; sh = first.Height; }
        int rows = (int)Math.Ceiling((double)spritePaths.Length / cols);
        int cellW = sw * scale, cellH = sh * scale;
        using (var sheet = new Bitmap(cols * cellW, rows * cellH, PixelFormat.Format32bppArgb))
        using (var g = Graphics.FromImage(sheet)) {
            g.Clear(Color.FromArgb(255, 24, 28, 42));
            g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.NearestNeighbor;
            g.PixelOffsetMode = System.Drawing.Drawing2D.PixelOffsetMode.Half;
            for (int i = 0; i < spritePaths.Length; i++) {
                int col = i % cols, row = i / cols;
                using (var sp = new Bitmap(spritePaths[i])) {
                    g.DrawImage(sp, col * cellW, row * cellH, cellW, cellH);
                }
            }
            sheet.Save(outPath, ImageFormat.Png);
        }
    }
}
