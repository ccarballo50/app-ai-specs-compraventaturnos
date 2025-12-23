# SCRUM-01 – Backend – Endpoint /users/me

## 1. Summary

Implement the GET `/users/me` endpoint following:
- base-standards.mdc
- backend-standards.mdc
- data-model.md (User entity)
- api-spec.yml

The endpoint returns the authenticated user profile.

For now, authentication will be simulated with a temporary middleware
that injects a mock user until the real system is implemented.

## 2. Requirements

### Functional requirements
- The endpoint MUST exist at `GET /users/me`.
- It MUST return a `User` object as defined in `api-spec.yml`.
- The backend MUST include a simple mock user middleware:
  - `req.user = { id, name, email, role }`
- The controller should only read `req.user` and return it.
- No DB is used yet (DB integration will come later).

### Non-functional requirements
- Code must follow all patterns defined in:
  - base-standards.mdc
  - backend-standards.mdc
- Must be structured in:
  - route
  - controller
  - (optional) service layer prepared for future expansion
- Controller must include:
  - Input validation (even if minimal)
  - Correct typing (TypeScript strict mode)

### Out of scope (future tickets)
- Real authentication
- Database integration
- Role-based authorization
- Admin features

## 3. File structure (backend)

backend/
src/
routes/
users.routes.ts
controllers/
users.controller.ts
services/
users.service.ts
middleware/
mockUser.ts
index.ts


## 4. Implementation steps

1. **Create middleware** `mockUser.ts`:
   - Inject `req.user` with:
     ```ts
     {
       id: "11111111-1111-1111-1111-111111111111",
       name: "Dr. César Carballo",
       email: "cesar@example.com",
       role: "adjunto"
     }
     ```

2. **Register middleware** in `index.ts` before routes.

3. **Create controller** `users.controller.ts`
   - Export function `getCurrentUser`
   - Return `req.user` with 200 status

4. **Create routes** `users.routes.ts`
   - Import controller
   - Define `router.get("/me", getCurrentUser)`
   - Export router

5. **Register route** in `index.ts` as:
   ```ts
   app.use("/users", usersRouter);

6. **Ensure the response matches the OpenAPI schema User.**