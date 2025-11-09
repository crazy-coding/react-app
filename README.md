# Football League Frontend

This is a lightweight React + Vite frontend scaffold for the Football League Management System backend (Django + DRF).

Features included:
- Vite + React + TypeScript starter
- React Router for navigation
- Axios API client configured to talk to the Django API
- React Query for data fetching and caching
- Bootstrap 5 for quick styling

Getting started (Windows PowerShell):

```powershell
cd c:\Users\Administrator\Downloads\react-app
npm install
npm run dev
```

By default the app expects the Django API to be available at http://127.0.0.1:8000. You can override with an environment variable by creating a `.env` file with:

VITE_API_BASE=http://your-backend-host:8000

Notes:
- This scaffold includes basic pages (Dashboard, Leagues, Teams, Players, Games). The `Dashboard` aggregates leagues, upcoming games, and top scorers from the API.
- Configure CORS on your Django backend (e.g., django-cors-headers) to allow requests from the frontend origin (http://localhost:5173).
- Add authentication and more features as needed.
- The Dashboard is available at `/dashboard` (the app root redirects to it).


Backend Endpoints
api/auth/token/ [name='token_obtain_pair']
api/auth/token/refresh/ [name='token_refresh']
api/auth/token/verify/ [name='token_verify']
api/auth/user/ [name='user_me']
api/ ^leagues/$ [name='league-list']
api/ ^leagues\.(?P<format>[a-z0-9]+)/?$ [name='league-list']
api/ ^leagues/(?P<pk>[^/.]+)/$ [name='league-detail']
api/ ^leagues/(?P<pk>[^/.]+)\.(?P<format>[a-z0-9]+)/?$ [name='league-detail']
api/ ^leagues/(?P<pk>[^/.]+)/standings/$ [name='league-standings']
api/ ^leagues/(?P<pk>[^/.]+)/standings\.(?P<format>[a-z0-9]+)/?$ [name='league-standings']
api/ ^seasons/$ [name='season-list']
api/ ^seasons\.(?P<format>[a-z0-9]+)/?$ [name='season-list']
api/ ^seasons/(?P<pk>[^/.]+)/$ [name='season-detail']
api/ ^seasons/(?P<pk>[^/.]+)\.(?P<format>[a-z0-9]+)/?$ [name='season-detail']
api/ ^seasons/(?P<pk>[^/.]+)/update_standings/$ [name='season-update-standings']
api/ ^seasons/(?P<pk>[^/.]+)/update_standings\.(?P<format>[a-z0-9]+)/?$ [name='season-update-standings']
api/ ^teams/$ [name='team-list']
api/ ^teams\.(?P<format>[a-z0-9]+)/?$ [name='team-list']
api/ ^teams/(?P<pk>[^/.]+)/$ [name='team-detail']
api/ ^teams/(?P<pk>[^/.]+)\.(?P<format>[a-z0-9]+)/?$ [name='team-detail']
api/ ^teams/(?P<pk>[^/.]+)/fixtures/$ [name='team-fixtures']
api/ ^teams/(?P<pk>[^/.]+)/fixtures\.(?P<format>[a-z0-9]+)/?$ [name='team-fixtures']
api/ ^games/$ [name='game-list']
api/ ^games\.(?P<format>[a-z0-9]+)/?$ [name='game-list']
api/ ^games/(?P<pk>[^/.]+)/$ [name='game-detail']
api/ ^games/(?P<pk>[^/.]+)\.(?P<format>[a-z0-9]+)/?$ [name='game-detail']
api/ ^standings/$ [name='standing-list']
api/ ^standings\.(?P<format>[a-z0-9]+)/?$ [name='standing-list']
api/ ^standings/(?P<pk>[^/.]+)/$ [name='standing-detail']
api/ ^standings/(?P<pk>[^/.]+)\.(?P<format>[a-z0-9]+)/?$ [name='standing-detail']
api/ ^players/$ [name='player-list']
api/ ^players\.(?P<format>[a-z0-9]+)/?$ [name='player-list']
api/ ^players/(?P<pk>[^/.]+)/$ [name='player-detail']
api/ ^players/(?P<pk>[^/.]+)\.(?P<format>[a-z0-9]+)/?$ [name='player-detail']
api/ ^goals/$ [name='goal-list']
api/ ^goals\.(?P<format>[a-z0-9]+)/?$ [name='goal-list']
api/ ^goals/(?P<pk>[^/.]+)/$ [name='goal-detail']
api/ ^goals/(?P<pk>[^/.]+)\.(?P<format>[a-z0-9]+)/?$ [name='goal-detail']
api/ ^users/$ [name='user-list']
api/ ^users\.(?P<format>[a-z0-9]+)/?$ [name='user-list']
api/ ^users/me/$ [name='user-me']
api/ ^users/me\.(?P<format>[a-z0-9]+)/?$ [name='user-me']
api/ ^users/(?P<pk>[^/.]+)/$ [name='user-detail']
api/ ^users/(?P<pk>[^/.]+)\.(?P<format>[a-z0-9]+)/?$ [name='user-detail']
api/ ^stats/$ [name='stats-list']
api/ ^stats\.(?P<format>[a-z0-9]+)/?$ [name='stats-list']
api/ [name='api-root']
api/ <drf_format_suffix:format> [name='api-root']