import 'package:flutter/material.dart';
import 'theme.dart';

/// يُرفع مع كل إصدار (مع version في pubspec.yaml).
const kAppVersion = '1.6.1';

enum MarkStyle { primary, mono }

/// رمز «البشرى»: إطار شاشة مستدير بشريط فيروزي وذهبي، ونافذة داكنة بمثلث تشغيل
/// ذهبي، ونقطة ذهبية أسفلها (نقطة الباء). مرسوم بالمتجهات ليبقى واضحًا حتى 20 بكسل.
/// شعار البشرى: نجمة ثمانية زرقاء حول زر التشغيل (assets/brand/mark.png بخلفية شفافة).
/// النمط الأحادي (للعلامة المائية فوق الفيديو) يلوّنه بالأبيض.
class BushraMark extends StatelessWidget {
  final double size;
  final MarkStyle style;
  const BushraMark({super.key, this.size = 40, this.style = MarkStyle.primary});

  @override
  Widget build(BuildContext context) {
    final img = Image.asset('assets/brand/mark.png', width: size, height: size, filterQuality: FilterQuality.medium,
        cacheWidth: (size * MediaQuery.devicePixelRatioOf(context)).round().clamp(32, 512));
    return style == MarkStyle.mono
        ? ColorFiltered(colorFilter: const ColorFilter.mode(Colors.white, BlendMode.srcIn), child: img)
        : img;
  }
}

class BushraLogo extends StatelessWidget {
  final double size;
  final bool tagline;
  const BushraLogo({super.key, this.size = 36, this.tagline = false});

  @override
  Widget build(BuildContext context) {
    final p = context.bc;
    return Row(mainAxisSize: MainAxisSize.min, children: [
      BushraMark(size: size),
      SizedBox(width: size * .28),
      Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text('البشرى', style: TextStyle(fontFamily: kFont, fontWeight: FontWeight.w700,
            fontSize: size * .62, height: 1.1, color: p.text)),
        if (tagline)
          Text('شاهد ما تحب، بسهولة.', style: TextStyle(fontFamily: kFont, fontSize: size * .3,
              color: p.text2, height: 1.4)),
      ]),
    ]);
  }
}
