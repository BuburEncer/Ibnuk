ID | status | priority | type | title | depends-on
T-001 | done | P2 | chore | Add project_images table and migration | -
T-002 | done | P2 | feature | Add project detail page linked from list | -
T-003 | done | P2 | feature | Add gallery admin actions and UI | T-001
T-004 | done | P2 | feature | Render gallery with lazy image route | T-001, T-003
T-005 | done | P3 | refactor | Serve main image and video through a route | T-004
T-006 | done | P2 | bug | Reject non-http project links | -
T-007 | done | P2 | chore | Patch dependency advisories | -
T-008 | done | P1 | bug | Fit admin uploads in Vercel body limit | -
T-009 | done | P3 | chore | Upgrade drizzle-orm to 0.45 | -
T-010 | done | P3 | chore | Upgrade vitest to 5 | -
T-011 | done | P2 | feature | Add content folder import script | -
T-012 | done | P2 | chore | Move current projects into content folder | T-011
T-013 | done | P2 | refactor | Remove admin page and write actions | T-011, T-012
T-014 | done | P3 | feature | Add styled not found page | -
T-015 | done | P3 | feature | Add styled error page | -
