# Vitrin

**A digital signage management platform.** Upload images and videos, build playlists, schedule them, and push content to screens in real time — while watching which screens are online.

> 🚧 **Status: in active development.** See "Working today" for what is already built.

---

## Why Vitrin?

Retail stores, cafés and offices use screens to show menus, campaigns and announcements. Updating them usually means someone walking to each screen with a USB stick. Vitrin lets an editor change what every screen shows from a single web panel, and the change appears instantly.

## Working today

- **Screens API**: create, read, update and delete screens, with input validation
- **Media API**: upload files and list them
- **Admin panel**: lists, adds and deletes screens

## Planned

- **Screen pairing**: register screens with a 6-digit code
- **Playlists & scheduling**: e.g. breakfast menu 09:00–12:00, lunch menu afterwards
- **Real-time updates**: push content changes to screens with SignalR
- **Live status**: see which screens are online or offline (heartbeat)
- **Roles**: Admin and Editor permissions with JWT authentication

## Tech stack

| Layer    | In use                                                    | Planned                         |
| -------- | --------------------------------------------------------- | ------------------------------- |
| Backend  | C# · ASP.NET Core Web API (.NET 10)                       | SignalR                         |
| Database | PostgreSQL · Entity Framework Core                        |                                 |
| Frontend | React · TypeScript · Vite · TanStack Query · Tailwind CSS |                                 |
| Testing  |                                                           | xUnit                           |
| DevOps   |                                                           | Docker Compose · GitHub Actions |

## Architecture

This is the target architecture. SignalR and the screen player are not built yet.

```mermaid
flowchart LR
    Admin["Admin panel<br/>(React + TS)"] -- REST --> API["ASP.NET Core API"]
    API --> DB[("PostgreSQL")]
    API -- SignalR --> Player["Screen player<br/>(browser on a display)"]
    Player -- heartbeat --> API
```

## Decisions

**Uploaded files are stored on disk, not in the database.**
Large videos would bloat the database and make reading them slower. The database only keeps each file's name, type, size and URL. The trade-off: a file and its record can get out of sync, so both have to be handled together.

## Known limitations

- No authentication yet: anyone who can reach the API can change data
- No automated tests yet
- Uploaded files live on one server's disk, so they must be moved if the server changes

## Roadmap

- [x] Project setup — ASP.NET Core Web API scaffold
- [x] Screens API — first domain model and CRUD endpoints
- [x] Database — PostgreSQL with EF Core migrations
- [x] Media API — upload and list files
- [ ] Admin panel — React + TypeScript
- [ ] Screen player + real-time content push (SignalR)
- [ ] Playlists, scheduling, online/offline status
- [ ] Authentication, roles and screen pairing
- [ ] Tests, error handling, logging
- [ ] Docker Compose + CI with GitHub Actions
- [ ] Live demo deployment

## Getting started

**Requirements:** [.NET 10 SDK](https://dotnet.microsoft.com/download), [Node.js](https://nodejs.org/) 20.19+ and PostgreSQL

**Backend:**

```bash
git clone https://github.com/idilorul/vitrin.git
cd vitrin/backend/Vitrin.Api

# Use your own PostgreSQL user (add ;Password=... if it has one)
export ConnectionStrings__DefaultConnection="Host=localhost;Port=5432;Database=vitrin;Username=YOUR_USER"

# Create the database and tables
dotnet tool install --global dotnet-ef --version "10.*"
dotnet ef database update

dotnet run
```

The API starts on `http://localhost:5224`.

**Frontend** (in a second terminal):

```bash
cd vitrin/frontend
npm install
npm run dev
```

The admin panel opens on `http://localhost:5173`.

## Project structure

```
vitrin/
├── backend/
│   ├── Vitrin.slnx          # .NET solution
│   └── Vitrin.Api/          # ASP.NET Core Web API
└── frontend/                # React + TypeScript panel (Vite, Tailwind)
```

## Author

**Eylül İdil Orul** — [GitHub](https://github.com/idilorul) · [LinkedIn](https://www.linkedin.com/in/eylul-idil-orul)
