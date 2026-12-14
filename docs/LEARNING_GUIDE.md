# Learning Guide & Viva Prep

Your rules say you must understand every line and may face a viva. Use this file.

## Request flow (memorise this)
Client -> `server.js` -> `express.json()` -> `/api/tasks` router -> (`validateObjectId`) ->
controller -> Mongoose model -> MongoDB -> JSON response. Any error -> `errorHandler`.

## Why is each file separate?
- **models**: data shape and validation. **controllers**: what to do. **routes**: which URL calls what.
  Separation means you can change one without breaking the others.

## Likely viva questions
1. What is middleware? Name three used here. (`express.json`, `validateObjectId`, `errorHandler`)
2. Why must `/stats` come before `/:id` in the router?
3. Difference between PUT and PATCH? Why PATCH here?
4. Why `runValidators: true` and `new: true` in `findByIdAndUpdate`?
5. Why 400 vs 404 vs 500? Give one example of each from this project.
6. What does `timestamps: true` do?
7. Why is `.env` in `.gitignore` but `.env.example` is committed?
8. What does `asyncHandler` solve in Express 4?
9. Why do we escape the search text before using `$regex`?
10. What does `skip()` / `limit()` do in pagination?
11. What is an aggregation pipeline? Explain `$group` in `getTaskStats`.
12. Why does the server connect to the DB before calling `app.listen`?

## Things to do yourself (this is where the learning happens)
- [ ] Type the code out/modify it rather than just pasting; rename things in your own style.
- [ ] Run every Postman request and read the responses; break things on purpose.
- [ ] Make small, meaningful Git commits (need 12+): e.g. "Set up Express server", "Add Task model",
      "Add create task endpoint", "Add error middleware"... Commit as you build, feature by feature.
- [ ] Create a free MongoDB Atlas cluster, whitelist IPs, put the URI in Render/Railway env vars (not in code).
- [ ] Deploy, then update the live link and AI usage note in the README.
- [ ] Take Postman screenshots (success + error cases) and add them to the README.

## Common mistakes to verify
- `.env` accidentally committed (run `git status` before every push).
- Forgetting `Content-Type: application/json` in Postman -> `req.body` is empty.
- Atlas "Network Access" not allowing your host -> connection timeout after deployment.
- Using a hard-coded port on the host; use `process.env.PORT`.
- Sending status `"Done"` instead of `"Completed"`: you should get a 400, not a crash.

## Extension ideas (to deepen understanding)
Add a `category` field, JWT auth with bcrypt (user-specific tasks), or Swagger docs.
