<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Imported application
- Preserve the target TanStack bootstrap and dependency versions while importing repository app routes, shared music UI, and styles, so hosting compatibility is retained.
- Keep the bundled read-only music catalog under public/data/music-catalog and its existing query loaders, because the source has no account-backed database.
- Import additional providers into separate static indexes with source-scoped artist IDs and on-demand collection files; this preserves original identifiers and keeps homepage payloads small.
- Register each added provider folder in EXTRA_PROVIDERS (src/lib/music/catalog.ts); pages merge them so one provider's failure never hides another.
- Fresh Teacher audio streams from raw.githubusercontent.com rather than CDN copies, keeping ~2 GB of mixes out of the repo.
- Bake artwork offline in bounded batches into immutable Lovable asset pointers, resolving original URLs through a separate manifest; this protects images without changing catalog IDs, audio, or inflating git with binaries.
- Keep mixed-provider trial selection deterministic and independent of the live manifest so interrupted runs retry the same URLs rather than silently selecting new images.
- baked-artwork.json values may be absolute https URLs to sister Lovable sites' assets; resolveArtwork returns them as-is, avoiding re-baking already-hosted covers.
