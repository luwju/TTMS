import 'package:flutter/material.dart';
import 'features/landing/landing_screen.dart';
import 'features/driver/driver_shell.dart';
import 'features/officer/officer_shell.dart';
import 'features/admin/admin_shell.dart';

void main() {
  runApp(const AartemsApp());
}

class AartemsApp extends StatelessWidget {
  const AartemsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'AARTEMS',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF2563EB)),
        useMaterial3: true,
      ),
      initialRoute: '/',
      routes: {
        '/': (context) => const LandingScreen(),
        '/driver': (context) => const DriverShell(),
        '/officer': (context) => const OfficerShell(),
        '/admin': (context) => const AdminShell(),
      },
    );
  }
}




