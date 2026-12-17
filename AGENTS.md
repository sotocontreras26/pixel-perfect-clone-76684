<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Role previews live in a parameterized example route and use sample data with in-memory interactions; this keeps demonstrations separate from real authentication and persisted records.
- Academic views share a single transcribed EPIIS schedule with course-group identities and source-page references; missing metadata stays unknown to avoid inventing institutional facts.

- Real accounts use Supabase Auth and a client-only pathless authenticated layout; all protected server actions must independently verify their bearer token. Public role examples never grant real permissions.
