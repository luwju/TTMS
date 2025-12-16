import 'package:flutter/material.dart';
import 'dashboard/officer_dashboard_screen.dart';

class OfficerShell extends StatefulWidget {
  const OfficerShell({super.key});

  @override
  State<OfficerShell> createState() => _OfficerShellState();
}

class _OfficerShellState extends State<OfficerShell> {
  int _index = 0;

  @override
  Widget build(BuildContext context) {
    final pages = <Widget>[
      const OfficerDashboardScreen(),
      const _PlaceholderPage(title: 'Incidents queue (soon)'),
      const _PlaceholderPage(title: 'Response tools (soon)'),
      const _PlaceholderPage(title: 'Broadcast (soon)'),
    ];

    return Scaffold(
      body: pages[_index],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _index,
        onDestinationSelected: (i) => setState(() => _index = i),
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.map_outlined),
            label: 'Map',
          ),
          NavigationDestination(
            icon: Icon(Icons.list_alt_outlined),
            label: 'Queue',
          ),
          NavigationDestination(
            icon: Icon(Icons.construction_outlined),
            label: 'Response',
          ),
          NavigationDestination(
            icon: Icon(Icons.campaign_outlined),
            label: 'Broadcast',
          ),
        ],
      ),
    );
  }
}

class _PlaceholderPage extends StatelessWidget {
  const _PlaceholderPage({required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Text(
        title,
        style: Theme.of(context).textTheme.titleMedium,
      ),
    );
  }
}



