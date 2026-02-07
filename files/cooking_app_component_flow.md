# Cooking App - Component Flow Diagram

## App Architecture Overview

```mermaid
graph TB
    App[App Entry Point]
    Nav[Bottom Navigation]
    
    App --> Nav
    
    Nav --> Inv[Inventory Screen]
    Nav --> Asst[Assistant Screen]
    Nav --> Rec[Recipes Screen]
    Nav --> Set[Settings Screen]
    
    %% Inventory Flow
    Inv --> InvSup[Supplementary Tab]
    Inv --> InvMain[Mains Tab]
    
    InvSup --> AddSup[Add Supplementary]
    InvSup --> EditSup[Edit/Delete]
    InvSup --> SupList[Supplementary List]
    
    InvMain --> AddMain[Add Main Item]
    InvMain --> RefreshMain[Refresh Status]
    InvMain --> MainList[Mains List]
    
    AddSup --> DB[(SQLite Database)]
    EditSup --> DB
    AddMain --> DB
    RefreshMain --> DB
    
    %% Assistant Flow
    Asst --> QA[Q&A Mode]
    Asst --> RecGen[Recipe Generation Mode]
    
    QA --> SearchQA[Search Existing Q&A]
    QA --> AskGemini[Ask Gemini]
    SearchQA --> DB
    AskGemini --> Gemini[Gemini Flash API]
    Gemini --> SaveQA[Save Q&A]
    SaveQA --> DB
    
    RecGen --> ParseReq[Parse Recipe Request]
    ParseReq --> CheckInv[Check Inventory]
    CheckInv --> DB
    CheckInv --> ValidateMain{Mains Available?}
    ValidateMain -->|No| SuggestAlt[Suggest Alternatives]
    ValidateMain -->|Yes| GenRecipe[Generate Recipe]
    GenRecipe --> Gemini
    Gemini --> DisplayRec[Display Recipe]
    DisplayRec --> SaveRec[Save Recipe?]
    SaveRec --> DB
    
    %% Recipes Flow
    Rec --> RecList[Recipe List/Grid]
    Rec --> RecSearch[Search Recipes]
    RecList --> RecDetail[Recipe Detail View]
    RecDetail --> RecIngred[Ingredients Section]
    RecDetail --> RecInstr[Instructions Section]
    RecDetail --> RecNotes[Notes Section]
    RecSearch --> DB
    RecList --> DB
    
    %% Settings Flow
    Set --> APIKey[Manage API Key]
    Set --> NotifSet[Notification Settings]
    Set --> DataMgmt[Data Management]
    
    APIKey --> SecStore[Secure Storage]
    NotifSet --> NotifSvc[Notification Service]
    DataMgmt --> DB
    
    %% Notification Service
    NotifSvc --> WeeklyRem[Weekly Reminder]
    WeeklyRem --> Inv
    
    style DB fill:#e1f5ff
    style Gemini fill:#fff4e1
    style SecStore fill:#ffe1e1
```

## Data Flow Diagram

```mermaid
graph LR
    User((User))
    
    %% Inventory Management Flow
    User -->|Add Items| InvUI[Inventory UI]
    InvUI -->|Store| DB[(SQLite)]
    DB -->|Retrieve| InvUI
    
    %% AI Assistant Flow
    User -->|Ask Question| AsstUI[Assistant UI]
    AsstUI -->|Check Cache| DB
    DB -->|No Match| GeminiSvc[Gemini Service]
    AsstUI -->|New Question| GeminiSvc
    GeminiSvc -->|API Call| Gemini[Gemini Flash API]
    Gemini -->|Response| GeminiSvc
    GeminiSvc -->|Save| DB
    GeminiSvc -->|Display| AsstUI
    
    %% Recipe Generation Flow
    User -->|Request Recipe| RecUI[Recipe UI]
    RecUI -->|Get Inventory| DB
    RecUI -->|Build Prompt| PromptBuilder[Prompt Builder]
    PromptBuilder -->|Send Request| Gemini
    Gemini -->|Recipe JSON| RecUI
    RecUI -->|Save Recipe| DB
    
    %% Notification Flow
    NotifSvc[Notification Service] -->|Weekly| User
    User -->|Update Inventory| InvUI
    
    style DB fill:#e1f5ff
    style Gemini fill:#fff4e1
    style User fill:#d4edda
```

## Component Hierarchy

```mermaid
graph TD
    App[App.js]
    
    App --> NavContainer[Navigation Container]
    App --> DBService[Database Service]
    App --> GeminiService[Gemini Service]
    App --> NotificationService[Notification Service]
    
    NavContainer --> BottomNav[Bottom Tab Navigator]
    
    BottomNav --> InventoryStack[Inventory Stack]
    BottomNav --> AssistantStack[Assistant Stack]
    BottomNav --> RecipesStack[Recipes Stack]
    BottomNav --> SettingsStack[Settings Stack]
    
    %% Inventory Components
    InventoryStack --> InventoryScreen[InventoryScreen.js]
    InventoryScreen --> SupplementaryTab[SupplementaryTab.js]
    InventoryScreen --> MainsTab[MainsTab.js]
    
    SupplementaryTab --> ItemList[ItemList Component]
    SupplementaryTab --> AddItemModal[AddItemModal]
    MainsTab --> ItemList
    MainsTab --> AddMainModal[AddMainModal]
    MainsTab --> RefreshButton[RefreshButton]
    
    %% Assistant Components
    AssistantStack --> AssistantScreen[AssistantScreen.js]
    AssistantScreen --> ChatInterface[ChatInterface]
    AssistantScreen --> ModeToggle[Mode Toggle Q&A/Recipe]
    ChatInterface --> MessageList[MessageList]
    ChatInterface --> InputBox[InputBox]
    ChatInterface --> SearchResults[SearchResults]
    
    %% Recipes Components
    RecipesStack --> RecipesScreen[RecipesScreen.js]
    RecipesScreen --> RecipeGrid[RecipeGrid]
    RecipesScreen --> RecipeSearch[RecipeSearch]
    RecipeGrid --> RecipeCard[RecipeCard]
    RecipeCard --> RecipeDetailModal[RecipeDetailModal]
    RecipeDetailModal --> IngredientsSection[IngredientsSection]
    RecipeDetailModal --> InstructionsSection[InstructionsSection]
    
    %% Settings Components
    SettingsStack --> SettingsScreen[SettingsScreen.js]
    SettingsScreen --> APIKeyInput[APIKeyInput]
    SettingsScreen --> NotificationSettings[NotificationSettings]
    SettingsScreen --> DataExport[DataExport]
    
    %% Services
    DBService --> InventoryDB[Inventory DB Methods]
    DBService --> RecipesDB[Recipes DB Methods]
    DBService --> QADB[Q&A DB Methods]
    
    GeminiService --> APIClient[API Client]
    GeminiService --> RateLimiter[Rate Limiter]
    GeminiService --> PromptTemplates[Prompt Templates]
    
    style App fill:#4CAF50,color:#fff
    style DBService fill:#2196F3,color:#fff
    style GeminiService fill:#FF9800,color:#fff
    style NotificationService fill:#9C27B0,color:#fff
```

## User Flow: Recipe Generation

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Assistant UI
    participant PS as Prompt Service
    participant DB as Database
    participant G as Gemini API
    
    U->>UI: "I want to make chicken parm"
    UI->>PS: Parse request
    PS->>DB: Get mains inventory
    DB-->>PS: [chicken, pasta, eggs, ...]
    PS->>DB: Get supplementary inventory
    DB-->>PS: [basil, oregano, olive oil, ...]
    
    PS->>PS: Check if required mains available
    
    alt Mains Available
        PS->>G: Generate recipe with inventory context
        G-->>PS: Recipe JSON
        PS->>UI: Display recipe
        UI->>U: Show recipe with ingredients & steps
        U->>UI: Save recipe
        UI->>DB: Store recipe
    else Missing Main Ingredients
        PS->>UI: "You don't have mozzarella"
        UI->>U: Show missing items + alternatives
        U->>UI: Choose alternative
        UI->>PS: Generate alternative recipe
    end
```

## Database Schema Diagram

```mermaid
erDiagram
    SUPPLEMENTARY_ITEMS {
        int id PK
        string name
        string category
        datetime date_added
        string notes
    }
    
    MAIN_ITEMS {
        int id PK
        string name
        string category
        string quantity
        datetime date_added
        string status
        date expiration_date
    }
    
    QA_PAIRS {
        int id PK
        string question
        string answer
        datetime date_asked
        string tags
    }
    
    RECIPES {
        int id PK
        string name
        string ingredients
        string instructions
        int prep_time
        int cook_time
        string notes
        datetime date_created
        datetime date_last_made
        int rating
    }
    
    APP_SETTINGS {
        int id PK
        string key
        string value
    }
```

## Screen Navigation Flow

```mermaid
stateDiagram-v2
    [*] --> InventoryScreen: App Launch
    
    InventoryScreen --> SupplementaryTab: Select Tab
    InventoryScreen --> MainsTab: Select Tab
    
    SupplementaryTab --> AddSupplementary: Tap Add
    SupplementaryTab --> EditSupplementary: Tap Item
    
    MainsTab --> AddMain: Tap Add
    MainsTab --> RefreshMains: Weekly Notification
    MainsTab --> EditMain: Tap Item
    
    InventoryScreen --> AssistantScreen: Nav Button
    AssistantScreen --> QAMode: Toggle Mode
    AssistantScreen --> RecipeMode: Toggle Mode
    
    QAMode --> SearchExisting: Type Question
    QAMode --> AskGemini: Submit New
    
    RecipeMode --> CheckInventory: Request Recipe
    CheckInventory --> GenerateRecipe: Mains Available
    CheckInventory --> ShowAlternatives: Missing Mains
    GenerateRecipe --> SaveRecipe: Save Button
    
    AssistantScreen --> RecipesScreen: Nav Button
    RecipesScreen --> RecipeDetail: Tap Recipe
    RecipeDetail --> RecipesScreen: Back
    
    RecipesScreen --> SettingsScreen: Nav Button
    SettingsScreen --> APIKeyManagement: Manage API
    SettingsScreen --> NotificationPrefs: Edit Notifications
    
    SettingsScreen --> InventoryScreen: Nav Button
```

---

## Component Responsibility Matrix

| Component | Responsibilities | Dependencies |
|-----------|-----------------|--------------|
| **Database Service** | CRUD operations, schema management, migrations | expo-sqlite |
| **Gemini Service** | API calls, rate limiting, prompt building, response parsing | @google/generative-ai |
| **Notification Service** | Schedule/cancel notifications, handle permissions | expo-notifications |
| **Inventory Manager** | Add/edit/delete inventory items, status updates | Database Service |
| **Recipe Generator** | Parse requests, validate inventory, build prompts | Database, Gemini Service |
| **Q&A Manager** | Search existing, save new Q&As, similarity matching | Database, Gemini Service |
| **Navigation** | Screen routing, tab management | react-navigation |

---

## API Call Flow

```mermaid
sequenceDiagram
    participant C as Component
    participant GS as Gemini Service
    participant RL as Rate Limiter
    participant API as Gemini API
    participant DB as Database
    
    C->>GS: generateRecipe(prompt)
    GS->>RL: Check rate limit
    RL-->>GS: OK / Wait
    
    alt Rate limit OK
        GS->>API: POST /generateContent
        API-->>GS: Recipe response
        GS->>GS: Parse JSON
        GS->>DB: Cache response
        GS-->>C: Return recipe object
    else Rate limit exceeded
        GS-->>C: Error: Rate limit
        C->>C: Show retry message
    end
```

---

**End of Component Flow Documentation**
