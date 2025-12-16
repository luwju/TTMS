# AARTEMS Mobile (Flutter)

Role-based mobile app for drivers, traffic officers, and admins.

## Quick start

```bash
cd flutter-mobile
flutter pub get
flutter run
```

## Structure (aligned to your spec)

- `lib/main.dart` — app entry, routes for driver/officer/admin.
- `lib/features/role_selection/` — first screen after login.
- `lib/features/driver/home/` — driver home placeholder (map + quick report soon).
- `lib/features/officer/dashboard/` — officer dashboard placeholder.
- `lib/features/admin/analytics/` — admin mobile analytics placeholder.

## Next steps
- Add real map + quick incident report on `DriverHomeScreen`.
- Wire API calls to Next.js backend for `/api/incidents/report` and `/api/incidents/nearby`.
- Add localization (Amharic, Afaan Oromo) and theming in `lib/core/`.





