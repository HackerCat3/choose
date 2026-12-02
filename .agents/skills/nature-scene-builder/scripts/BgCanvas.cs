using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;

public class BgCanvas {
    public const int W = 480;
    public const int H = 360;

    public static Color Lerp(Color a, Color b, float t) {
        t = Math.Max(0f, Math.Min(1f, t));
        return Color.FromArgb(
            (int)(a.A + (b.A - a.A) * t),
            (int)(a.R + (b.R - a.R) * t),
            (int)(a.G + (b.G - a.G) * t),
            (int)(a.B + (b.B - a.B) * t));
    }

    public static void FillVGrad(Graphics g, int x, int y, int w, int h, Color top, Color bot, int bands) {
        if (bands <= 0) {
            using (var br = new LinearGradientBrush(new Rectangle(x, y, Math.Max(1, w), Math.Max(1, h)), top, bot, LinearGradientMode.Vertical))
                g.FillRectangle(br, x, y, w, h);
        } else {
            for (int i = 0; i < bands; i++) {
                float t = (float)i / Math.Max(1, bands - 1);
                int y0 = y + (i * h) / bands;
                int y1 = y + ((i + 1) * h) / bands;
                using (var br = new SolidBrush(Lerp(top, bot, t)))
                    g.FillRectangle(br, x, y0, w, Math.Max(1, y1 - y0));
            }
        }
    }

    public static void DrawGlow(Graphics g, float cx, float cy, float rx, float ry, Color center, int steps) {
        for (int i = steps; i >= 1; i--) {
            float f = (float)i / steps;
            int alpha = (int)(center.A * (1f - f * 0.72f) * 0.45f);
            using (var br = new SolidBrush(Color.FromArgb(Math.Max(4, alpha), center.R, center.G, center.B)))
                g.FillEllipse(br, cx - rx * f, cy - ry * f, rx * 2 * f, ry * 2 * f);
        }
    }

    public static void DrawSunbeam(Graphics g, PointF[] poly, Color c) {
        using (var br = new SolidBrush(c)) g.FillPolygon(br, poly);
    }

    public static Bitmap NewCanvas(out Graphics g) {
        var bmp = new Bitmap(W, H, PixelFormat.Format32bppArgb);
        g = Graphics.FromImage(bmp);
        g.SmoothingMode = SmoothingMode.None;
        g.InterpolationMode = InterpolationMode.NearestNeighbor;
        return bmp;
    }

    public static void AddPixelGrain(Bitmap bmp, int seed, int strength) {
        var rnd = new Random(seed);
        for (int y = 0; y < H; y += 2) {
            for (int x = 0; x < W; x += 2) {
                int d = rnd.Next(-strength, strength + 1);
                Color c = bmp.GetPixel(x, y);
                bmp.SetPixel(x, y, Color.FromArgb(255,
                    Math.Max(0, Math.Min(255, c.R + d)),
                    Math.Max(0, Math.Min(255, c.G + d)),
                    Math.Max(0, Math.Min(255, c.B + d))));
            }
        }
    }

    public static void MakeBgSheet(string[] bgPaths, string outPath, int cols) {
        int rows = (int)Math.Ceiling((double)bgPaths.Length / cols);
        int cw = 320, ch = 240;
        using (var sheet = new Bitmap(cols * cw, rows * ch, PixelFormat.Format32bppArgb))
        using (var g = Graphics.FromImage(sheet)) {
            g.Clear(Color.FromArgb(255, 16, 18, 28));
            g.InterpolationMode = InterpolationMode.NearestNeighbor;
            for (int i = 0; i < bgPaths.Length; i++) {
                int col = i % cols, row = i / cols;
                using (var im = new Bitmap(bgPaths[i]))
                    g.DrawImage(im, col * cw, row * ch, cw, ch);
            }
            sheet.Save(outPath, ImageFormat.Png);
        }
    }
}
