import 'package:flutter/material.dart';

class LandingScreen extends StatelessWidget {
  const LandingScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;

    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [
              colorScheme.primaryContainer.withValues(alpha: 0.9),
              colorScheme.secondaryContainer.withValues(alpha: 0.9),
              Colors.black.withValues(alpha: 0.9),
            ],
          ),
        ),
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 6,
                      ),
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(12),
                        color: Colors.black.withValues(alpha: 0.2),
                      ),
                      child: const Text(
                        'AARTEMS',
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          letterSpacing: 1.2,
                        ),
                      ),
                    ),
                    IconButton(
                      icon: const Icon(Icons.language),
                      color: Colors.white,
                      onPressed: () {
                        // later: open language picker (English / አማርኛ / Afaan Oromoo)
                      },
                    ),
                  ],
                ),
                const SizedBox(height: 32),
                const Text(
                  'Smart traffic\nfor Addis Ababa',
                  style: TextStyle(
                    fontSize: 32,
                    height: 1.1,
                    fontWeight: FontWeight.bold,
                    color: Colors.white,
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  'Report emergencies, manage incidents, and see\nbetter routes with live traffic data.',
                  style: TextStyle(
                    color: Colors.white.withValues(alpha: 0.9),
                  ),
                ),
                const SizedBox(height: 32),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      _RoleTile(
                        icon: Icons.directions_car,
                        title: 'Driver',
                        subtitle: 'Report incidents, get live alerts & routes.',
                        color: Colors.lightBlueAccent.withValues(alpha: 0.9),
                        onTap: () => Navigator.pushNamed(context, '/driver'),
                      ),
                      const SizedBox(height: 12),
                      _RoleTile(
                        icon: Icons.local_police,
                        title: 'Traffic Officer',
                        subtitle:
                            'See priority queue and coordinate responses.',
                        color: Colors.orangeAccent.withValues(alpha: 0.9),
                        onTap: () => Navigator.pushNamed(context, '/officer'),
                      ),
                      const SizedBox(height: 12),
                      _RoleTile(
                        icon: Icons.admin_panel_settings,
                        title: 'Control Center',
                        subtitle:
                            'View analytics, hotspots and system health.',
                        color: Colors.greenAccent.withValues(alpha: 0.9),
                        onTap: () => Navigator.pushNamed(context, '/admin'),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  'GPS, premium features and multi-language (አማርኛ / Afaan Oromoo) will be added next.',
                  style: TextStyle(
                    fontSize: 12,
                    color: Colors.white.withValues(alpha: 0.8),
                  ),
                ),
                const SizedBox(height: 8),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _RoleTile extends StatelessWidget {
  const _RoleTile({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.color,
    required this.onTap,
  });

  final IconData icon;
  final String title;
  final String subtitle;
  final Color color;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return InkWell(
      borderRadius: BorderRadius.circular(20),
      onTap: onTap,
      child: Ink(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(20),
          color: Colors.black.withValues(alpha: 0.25),
        ),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              Container(
                height: 52,
                width: 52,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: color.withValues(alpha: 0.18),
                ),
                child: Icon(icon, color: color),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title,
                      style: theme.textTheme.titleMedium
                          ?.copyWith(color: Colors.white),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      subtitle,
                      style: theme.textTheme.bodySmall?.copyWith(
                        color: Colors.white.withValues(alpha: 0.85),
                      ),
                    ),
                  ],
                ),
              ),
              const Icon(Icons.chevron_right, color: Colors.white),
            ],
          ),
        ),
      ),
    );
  }
}


