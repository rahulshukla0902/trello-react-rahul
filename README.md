# Trello Clone

A responsive Trello-inspired task management application built with React and the official Trello REST API. The application enables users to manage boards, lists, cards, checklists, and checklist items directly through Trello.

## Features

### 1. Boards

- Fetch and display all available Trello boards.
- Create new boards.
- Navigate to an individual board.
- Display board information and background colors.

### 2. Lists

- Display all open lists belonging to a board.
- Create new lists.
- Archive existing lists.
- Display cards belonging to each list.

### 3. Cards

- Display cards inside their respective lists.
- Create new cards.
- Delete existing cards.
- Open a card to view and manage its details.

### 4. Checklists

- Display all checklists associated with a card.
- Create new checklists.
- Delete existing checklists.

### 5. Checklist Items

- Display checklist items inside their respective checklists.
- Create new checklist items.
- Delete existing checklist items.
- Mark checklist items as complete or incomplete.

### 6. General

- Client-side navigation using React Router.
- Responsive interface.
- Loading and error states for API operations.
- Confirmation prompts for destructive actions.
- UI updates immediately after successful API operations without requiring a full page reload.

---

## Tech Stack

| Technology       | Purpose                                     |
| ---------------- | ------------------------------------------- |
| React            | Building the user interface                 |
| Vite             | Development server and build tool           |
| JavaScript       | Application logic                           |
| React Router DOM | Client-side routing                         |
| Ant Design       | UI components and styling                   |
| Ant Design Icons | Interface icons                             |
| Axios            | HTTP requests to the Trello API             |
| React Hooks      | Component state and side-effect management  |
| Trello REST API  | Board, list, card, and checklist operations |

---

## Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git
- A Trello account
- Trello API key and token

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

Navigate into the project directory:

```bash
cd <project-directory>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory of the project.

Add the following variables:

```env
VITE_TRELLO_API_KEY=your_trello_api_key
VITE_TRELLO_TOKEN=your_trello_token
```

Replace the placeholder values with your actual Trello API key and token.

**Important:**

- Never commit your `.env` file to Git.
- The API key and token are used by the frontend to authenticate requests to Trello.
- Do not add your Trello API secret to the frontend.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 5. Build for production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Application Routes

The application uses React Router for client-side navigation.

| Route              | Description                                       |
| ------------------ | ------------------------------------------------- |
| `/`                | Redirects to `/boards`                            |
| `/boards`          | Displays all available boards                     |
| `/boards/:boardId` | Displays a selected board and its lists and cards |

---

## Project Structure

```text
trello-react-<first_name>/
│
├── public/
│
├── src/
│   │
│   ├── api/
│   │   ├── axiosInstance.js
│   │   ├── boardApi.js
│   │   ├── listApi.js
│   │   ├── cardApi.js
│   │   ├── checklistApi.js
│   │   └── checkitemApi.js
│   │
│   ├── assets/
│   │   └── trello.svg
│   │
│   ├── config/
│   │   ├── config.js
│   │
│   ├── components/
│   │   ├── boards/
│   │   │   ├── BoardCard.jsx
│   │   │   ├── BoardGrid.jsx
│   │   │   └── CreateBoardModal.jsx
│   │   │
│   │   ├── cards/
│   │   │   ├── CardItem.jsx
│   │   │   ├── CardDetailsModal.jsx
│   │   │   └── CreateCardForm.jsx
│   │   │
│   │   ├── lists/
│   │       ├── BoardList.jsx
│   │       ├── ListColumn.jsx
│   │       └── CreateListForm.jsx
│   │
│   ├── layout/
│   │   └── MainLayout.jsx
│   ├── pages/
│   │   ├── BoardsPage.jsx
│   │   └── BoardPage.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

### Folder Responsibilities

**`api/`**

Contains functions responsible for communicating with the Trello REST API. API requests are kept separate from UI components to make the application easier to maintain.

- `axiosInstance.js` – Configures the Axios instance with the Trello API base URL and authentication parameters.
- `boardApi.js` – Fetches and creates boards.
- `listApi.js` – Fetches, creates, and archives lists.
- `cardApi.js` – Fetches, creates, and deletes cards.
- `checklistApi.js` – Fetches, creates, and deletes checklists.
- `checkitemApi.js` – Creates, deletes, and updates checklist items.

**`components/`**

Contains reusable UI components grouped according to their responsibilities.

**`layout/`**

Contains overall application layout.

- `MainLayout.jsx` – Handles the application layout.

**`pages/`**

Contains page-level components associated with application routes.

- `BoardsPage.jsx` – Handles the boards listing page and board creation.
- `BoardPage.jsx` – Handles an individual board, including its lists and cards.

**`App.jsx`**

Defines the application's routes and navigation structure.

**`main.jsx`**

Application entry point. It renders the React application and imports the global styles and Ant Design reset stylesheet.

**`config.js`**

Imports the API configs from .env and lists them for further use in the application.

---

## API Integration

The application communicates directly with the official Trello REST API using Axios.

### API Operations

| Resource        | Operation               | HTTP Method |
| --------------- | ----------------------- | ----------- |
| Boards          | Fetch boards            | GET         |
| Boards          | Create board            | POST        |
| Boards          | Fetch individual board  | GET         |
| Lists           | Fetch board lists       | GET         |
| Lists           | Create list             | POST        |
| Lists           | Archive list            | PUT         |
| Cards           | Fetch list cards        | GET         |
| Cards           | Create card             | POST        |
| Cards           | Delete card             | DELETE      |
| Checklists      | Fetch card checklists   | GET         |
| Checklists      | Create checklist        | POST        |
| Checklists      | Delete checklist        | DELETE      |
| Checklist Items | Create item             | POST        |
| Checklist Items | Delete item             | DELETE      |
| Checklist Items | Update completion state | PUT         |

All API operations are implemented using the official Trello REST API endpoints.

---

## Deployment

The frontend can be deployed using a static hosting platform such as Vercel.

When deploying:

1. Import the Git repository into Vercel.
2. Configure the required environment variables in the project settings.
3. Add the environment variables before building the application.
4. Deploy the project.
5. Redeploy whenever environment variables are changed, because Vite embeds `VITE_` variables during the build process.

The application communicates directly with Trello's API; no separate backend server is required for this implementation.
