import { defineMsdmdCollection } from "./.agents/skills/msdmd/collection";

export default defineMsdmdCollection({
  "declarations": [
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "network_boundary": "none",
        "owner": "hmmm",
        "storage_boundary": "write",
        "summary": "vendored msdmd skill executors + the msdmd_refactor single-action orchestrator",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/__init__.py",
      "id": "a0p_skills_pkg_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ratios_runner, module_build_runner, boundaries_runner, capabilities_runner, msdmd_refactor",
        "summary": "vendored msdmd skill executors + the msdmd_refactor single-action orchestrator"
      },
      "file": "a0p_skills/__init__.py",
      "id": "a0p_skills_pkg"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "internal_surface": "none",
        "module_kind": "skill",
        "module_name": "a0p_skills",
        "network_boundary": "none",
        "owner": "hmmm",
        "public_surface": "ratios_runner, module_build_runner, boundaries_runner, capabilities_runner, msdmd_refactor",
        "rollback": "remove a0p_skills/ from the tree",
        "rollout": "default_enabled",
        "storage_boundary": "write",
        "summary": "vendored msdmd skill executors + the msdmd_refactor single-action orchestrator",
        "tests": "hmmm",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/__init__.py",
      "id": "a0p_skills_pkg"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "a0p_skills/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "a0p_skills/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "a0p_skills/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "a0p_skills/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "12:42"
      },
      "file": "a0p_skills/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "12:42"
      },
      "file": "a0p_skills/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "storage_boundary": "read",
        "summary": "risk-boundary-build skill executor \u2014 validates BOUNDARIES blocks against canon schema; reports gaps + hmmm",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/boundaries_runner.py",
      "id": "boundaries_runner_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "boundaries": "auth:none, storage:read, network:none, user_data:none",
        "exposes": "run, validate_entry, REQUIRED_FIELDS, summary",
        "owner": "a0p maintainer",
        "summary": "risk-boundary-build skill executor \u2014 validates BOUNDARIES blocks against canon schema; reports gaps + hmmm"
      },
      "file": "a0p_skills/boundaries_runner.py",
      "id": "boundaries_runner"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "internal_surface": "none",
        "module_kind": "skill",
        "module_name": "boundaries_runner",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "public_surface": "run, validate_entry, REQUIRED_FIELDS, summary",
        "rollback": "remove /api/skill/boundaries route and this module",
        "rollout": "default_enabled",
        "storage_boundary": "read",
        "summary": "risk-boundary-build skill executor \u2014 validates BOUNDARIES blocks against canon schema; reports gaps + hmmm",
        "tests": "hmmm",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/boundaries_runner.py",
      "id": "boundaries_runner"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "28:4"
      },
      "file": "a0p_skills/boundaries_runner.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "28:4"
      },
      "file": "a0p_skills/boundaries_runner.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:4"
      },
      "file": "a0p_skills/boundaries_runner.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:4"
      },
      "file": "a0p_skills/boundaries_runner.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "105:35"
      },
      "file": "a0p_skills/boundaries_runner.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "105:35"
      },
      "file": "a0p_skills/boundaries_runner.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "storage_boundary": "read",
        "summary": "cap-build skill executor \u2014 parses CAPABILITIES blocks, builds capability map, flags duplicates/hmmm/gaps",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/capabilities_runner.py",
      "id": "capabilities_runner_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "boundaries": "auth:none, storage:read, network:none, user_data:none",
        "exposes": "run, validate_entry, REQUIRED_FIELDS, summary",
        "owner": "a0p maintainer",
        "summary": "cap-build skill executor \u2014 parses CAPABILITIES blocks, builds capability map, flags duplicates/hmmm/gaps"
      },
      "file": "a0p_skills/capabilities_runner.py",
      "id": "capabilities_runner"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "internal_surface": "none",
        "module_kind": "skill",
        "module_name": "capabilities_runner",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "public_surface": "run, validate_entry, REQUIRED_FIELDS, summary",
        "rollback": "remove /api/skill/capabilities route and this module",
        "rollout": "default_enabled",
        "storage_boundary": "read",
        "summary": "cap-build skill executor \u2014 parses CAPABILITIES blocks, builds capability map, flags duplicates/hmmm/gaps",
        "tests": "hmmm",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/capabilities_runner.py",
      "id": "capabilities_runner"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "34:4"
      },
      "file": "a0p_skills/capabilities_runner.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "34:4"
      },
      "file": "a0p_skills/capabilities_runner.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:4"
      },
      "file": "a0p_skills/capabilities_runner.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:4"
      },
      "file": "a0p_skills/capabilities_runner.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "98:35"
      },
      "file": "a0p_skills/capabilities_runner.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "98:35"
      },
      "file": "a0p_skills/capabilities_runner.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "storage_boundary": "read",
        "summary": "meta-module-build skill executor \u2014 validates MODULE_BUILD schema + gap report",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "module_build_runner_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "boundaries": "auth:none, storage:read, network:none, user_data:none",
        "exposes": "run, validate_entry, REQUIRED_FIELDS, BOUNDARY_FIELDS, summary",
        "owner": "a0p maintainer",
        "summary": "meta-module-build skill executor \u2014 validates MODULE_BUILD schema + gap report"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "module_build_runner"
    },
    {
      "block": "CONTRACTS",
      "fields": {
        "call": "hmmm",
        "class": "correctness",
        "given": "per the module's declared behaviour",
        "then": "the named callable returns without raising"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "test_module_build_runner"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "internal_surface": "_allowed_module_kinds",
        "module_kind": "skill",
        "module_name": "module_build_runner",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "public_surface": "run, validate_entry, REQUIRED_FIELDS, BOUNDARY_FIELDS, summary",
        "rollback": "remove /api/skill/module-build route and this module",
        "rollout": "default_enabled",
        "storage_boundary": "read",
        "summary": "meta-module-build skill executor \u2014 validates MODULE_BUILD schema + gap report",
        "tests": "hmmm",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "module_build_runner"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "38:4"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "38:4"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:4"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:4"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "107:50"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "107:50"
      },
      "file": "a0p_skills/module_build_runner.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "msdmd_refactor \u2014 the single action that sets an msdmd refactor in motion.",
        "user_data_boundary": "hmmm"
      },
      "file": "a0p_skills/msdmd_refactor.py",
      "id": "msdmd_refactor_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "refactor_text, run, summary, main",
        "summary": "msdmd_refactor \u2014 the single action that sets an msdmd refactor in motion."
      },
      "file": "a0p_skills/msdmd_refactor.py",
      "id": "msdmd_refactor"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_module_name, _module_kind, _sanitize_id, _sanitize_summary, _surfaces, _derive, _render, _module_build_block, _boundaries_block, _capabilities_block, _ratios_block, _split_prefix, _iter_py",
        "module_kind": "hmmm",
        "module_name": "msdmd_refactor",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "refactor_text, run, summary, main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "msdmd_refactor \u2014 the single action that sets an msdmd refactor in motion.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "a0p_skills/msdmd_refactor.py",
      "id": "msdmd_refactor"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "69:17"
      },
      "file": "a0p_skills/msdmd_refactor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "69:17"
      },
      "file": "a0p_skills/msdmd_refactor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:4"
      },
      "file": "a0p_skills/msdmd_refactor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:4"
      },
      "file": "a0p_skills/msdmd_refactor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "226:80"
      },
      "file": "a0p_skills/msdmd_refactor.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "226:80"
      },
      "file": "a0p_skills/msdmd_refactor.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "storage_boundary": "read",
        "summary": "ratios skill executor \u2014 recomputes loc_comments/imports_exports/calls_definitions per file; fails on drift",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/ratios_runner.py",
      "id": "ratios_runner_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "boundaries": "auth:none, storage:read, network:none, user_data:none",
        "exposes": "run, COMPUTERS, compute_loc_comments, compute_imports_exports, compute_calls_definitions",
        "owner": "a0p maintainer",
        "summary": "ratios skill executor \u2014 recomputes loc_comments/imports_exports/calls_definitions per file; fails on drift"
      },
      "file": "a0p_skills/ratios_runner.py",
      "id": "ratios_runner"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "internal_surface": "_strip_ratios_lines, _is_in_string, _DOCSTRING_OPEN",
        "module_kind": "skill",
        "module_name": "ratios_runner",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "public_surface": "run, COMPUTERS, compute_loc_comments, compute_imports_exports, compute_calls_definitions",
        "rollback": "remove /api/skill/ratios route and this module",
        "rollout": "default_enabled",
        "storage_boundary": "read",
        "summary": "ratios skill executor \u2014 recomputes loc_comments/imports_exports/calls_definitions per file; fails on drift",
        "tests": "hmmm",
        "user_data_boundary": "none"
      },
      "file": "a0p_skills/ratios_runner.py",
      "id": "ratios_runner"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "60:9"
      },
      "file": "a0p_skills/ratios_runner.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "60:9"
      },
      "file": "a0p_skills/ratios_runner.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:7"
      },
      "file": "a0p_skills/ratios_runner.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:7"
      },
      "file": "a0p_skills/ratios_runner.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "165:41"
      },
      "file": "a0p_skills/ratios_runner.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "165:41"
      },
      "file": "a0p_skills/ratios_runner.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "app.py",
      "id": "app_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "register_static_mime_types, serve_generated_image, session_not_found_handler, invalid_file_upload_handler, llm_service_error_handler, web_search_error_handler, serve_index, serve_notes, serve_calendar, serve_cookbook, serve_email, serve_memory, serve_gallery, serve_tasks, serve_library, serve_backgrounds, serve_login, get_version, health_check, readiness_check, runtime_info",
        "summary": "hmmm"
      },
      "file": "app.py",
      "id": "app"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_RequestTimeoutMiddleware, _RevalidatingStatic, _serve_html_with_nonce, _lifespan, _startup_event, _shutdown_event",
        "module_kind": "hmmm",
        "module_name": "app",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "register_static_mime_types, serve_generated_image, session_not_found_handler, invalid_file_upload_handler, llm_service_error_handler, web_search_error_handler, serve_index, serve_notes, serve_calendar, serve_cookbook, serve_email, serve_memory, serve_gallery, serve_tasks, serve_library, serve_backgrounds, serve_login, get_version, health_check, readiness_check, runtime_info",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "app.py",
      "id": "app"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "318:40"
      },
      "file": "app.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "318:40"
      },
      "file": "app.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "105:21"
      },
      "file": "app.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "105:21"
      },
      "file": "app.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "732:252"
      },
      "file": "app.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "732:252"
      },
      "file": "app.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Odysseus companion bridge \u2014 additive LAN endpoints.",
        "user_data_boundary": "hmmm"
      },
      "file": "companion/__init__.py",
      "id": "companion_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Odysseus companion bridge \u2014 additive LAN endpoints."
      },
      "file": "companion/__init__.py",
      "id": "companion"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "companion",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Odysseus companion bridge \u2014 additive LAN endpoints.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "companion/__init__.py",
      "id": "companion"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "companion/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "companion/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "companion/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "companion/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:38"
      },
      "file": "companion/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:38"
      },
      "file": "companion/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared pairing helpers for the companion bridge.",
        "user_data_boundary": "hmmm"
      },
      "file": "companion/pairing.py",
      "id": "pairing_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "default_port, lan_ip_candidates, find_admin_user, mint_token, pairing_payload, pairing_qr_png_data_uri",
        "summary": "Shared pairing helpers for the companion bridge."
      },
      "file": "companion/pairing.py",
      "id": "pairing"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "pairing",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "default_port, lan_ip_candidates, find_admin_user, mint_token, pairing_payload, pairing_qr_png_data_uri",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared pairing helpers for the companion bridge.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "companion/pairing.py",
      "id": "pairing"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "27:7"
      },
      "file": "companion/pairing.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "27:7"
      },
      "file": "companion/pairing.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:6"
      },
      "file": "companion/pairing.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:6"
      },
      "file": "companion/pairing.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "78:53"
      },
      "file": "companion/pairing.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "78:53"
      },
      "file": "companion/pairing.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Companion bridge \u2014 /api/companion/*.",
        "user_data_boundary": "hmmm"
      },
      "file": "companion/routes.py",
      "id": "routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "token_owner, owner_can_see, mint_pairing_token, setup_companion_routes",
        "summary": "Companion bridge \u2014 /api/companion/*."
      },
      "file": "companion/routes.py",
      "id": "routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "token_owner, owner_can_see, mint_pairing_token, setup_companion_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Companion bridge \u2014 /api/companion/*.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "companion/routes.py",
      "id": "routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "44:9"
      },
      "file": "companion/routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "44:9"
      },
      "file": "companion/routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:4"
      },
      "file": "companion/routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:4"
      },
      "file": "companion/routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "149:88"
      },
      "file": "companion/routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "149:88"
      },
      "file": "companion/routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Chat Core \u2014 the essential chat experience.",
        "user_data_boundary": "hmmm"
      },
      "file": "core/__init__.py",
      "id": "core_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Chat Core \u2014 the essential chat experience."
      },
      "file": "core/__init__.py",
      "id": "core"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "core",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Chat Core \u2014 the essential chat experience.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/__init__.py",
      "id": "core"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "core/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "core/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "core/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "core/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "36:46"
      },
      "file": "core/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "36:46"
      },
      "file": "core/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Atomic JSON file writes.",
        "user_data_boundary": "hmmm"
      },
      "file": "core/atomic_io.py",
      "id": "atomic_io_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "atomic_write_json, atomic_write_text",
        "summary": "Atomic JSON file writes."
      },
      "file": "core/atomic_io.py",
      "id": "atomic_io"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "atomic_io",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "atomic_write_json, atomic_write_text",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Atomic JSON file writes.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/atomic_io.py",
      "id": "atomic_io"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "15:2"
      },
      "file": "core/atomic_io.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "15:2"
      },
      "file": "core/atomic_io.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "core/atomic_io.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "core/atomic_io.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "20:46"
      },
      "file": "core/atomic_io.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "20:46"
      },
      "file": "core/atomic_io.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Authentication module \u2014 multi-user password hashing, session tokens, config persistence.",
        "user_data_boundary": "hmmm"
      },
      "file": "core/auth.py",
      "id": "auth_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "AuthManager",
        "summary": "Authentication module \u2014 multi-user password hashing, session tokens, config persistence."
      },
      "file": "core/auth.py",
      "id": "auth"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_hash_password, _verify_password",
        "module_kind": "hmmm",
        "module_name": "auth",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "AuthManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Authentication module \u2014 multi-user password hashing, session tokens, config persistence.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/auth.py",
      "id": "auth"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "151:36"
      },
      "file": "core/auth.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "151:36"
      },
      "file": "core/auth.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "core/auth.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "core/auth.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "404:116"
      },
      "file": "core/auth.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "404:116"
      },
      "file": "core/auth.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Application-wide constants and configuration values.",
        "user_data_boundary": "hmmm"
      },
      "file": "core/constants.py",
      "id": "constants_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Application-wide constants and configuration values."
      },
      "file": "core/constants.py",
      "id": "constants"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "constants",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Application-wide constants and configuration values.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/constants.py",
      "id": "constants"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "17:0"
      },
      "file": "core/constants.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "17:0"
      },
      "file": "core/constants.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:0"
      },
      "file": "core/constants.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:0"
      },
      "file": "core/constants.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "24:40"
      },
      "file": "core/constants.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "24:40"
      },
      "file": "core/constants.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/database.py",
      "id": "database_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "utcnow_naive, TimestampMixin, set_sqlite_pragma, EncryptedText, Session, ChatMessage, Document, DocumentVersion, GalleryAlbum, GalleryImage, EmailAccount, ModelEndpoint, McpServer, Comparison, Signature, ApiToken, Webhook, UserTool, UserToolData, CrewMember, ScheduledTask, EditorDraft, TaskRun, Memory, Note, CalendarCal, CalendarEvent, Integration, init_db, get_db, get_db_session, bulk_insert_messages, cleanup_old_sessions, get_session_stats, get_detailed_stats, update_session_last_accessed, get_session_mode, set_session_mode, get_session_by_id, get_upcoming_events, archive_session",
        "summary": "hmmm"
      },
      "file": "core/database.py",
      "id": "database"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_migrate_add_last_message_at_column, _migrate_add_document_archived_column, _migrate_add_owner_column, _migrate_model_endpoints, _migrate_add_hidden_models_column, _migrate_add_model_endpoint_owner_column, _migrate_add_model_type_column, _migrate_add_model_endpoint_refresh_columns, _migrate_add_task_run_model_column, _migrate_add_supports_tools_column, _migrate_add_cached_models_column, _migrate_add_pinned_models_column, _migrate_add_notes_sort_order, _migrate_add_mode_column, _migrate_add_folder_column, _migrate_add_token_columns, _migrate_add_owner_to_table, _migrate_add_multiuser_owner_columns, _migrate_add_api_token_scopes_column, _migrate_assign_legacy_owner, _migrate_backfill_document_owner_from_session, _migrate_add_tidy_verdict, _migrate_add_doc_source_email_cols, _migrate_add_task_automation_columns, _migrate_add_oauth_config, _migrate_add_disabled_tools, _migrate_add_mcp_oauth_tokens_column, _migrate_add_task_v2_columns, _migrate_drop_ping_notes_tasks, _migrate_add_notifications_enabled, _migrate_add_crew_member_id, _migrate_add_assistant_columns, _migrate_seed_email_account, _migrate_chat_messages_fts, _migrate_add_email_smtp_security, _migrate_encrypt_endpoint_keys, _migrate_encrypt_signatures, _migrate_encrypt_email_passwords, _migrate_add_calendar_is_utc, _migrate_add_calendar_origin, _migrate_add_calendar_account_id, _migrate_add_calendar_metadata",
        "module_kind": "hmmm",
        "module_name": "database",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "utcnow_naive, TimestampMixin, set_sqlite_pragma, EncryptedText, Session, ChatMessage, Document, DocumentVersion, GalleryAlbum, GalleryImage, EmailAccount, ModelEndpoint, McpServer, Comparison, Signature, ApiToken, Webhook, UserTool, UserToolData, CrewMember, ScheduledTask, EditorDraft, TaskRun, Memory, Note, CalendarCal, CalendarEvent, Integration, init_db, get_db, get_db_session, bulk_insert_messages, cleanup_old_sessions, get_session_stats, get_detailed_stats, update_session_last_accessed, get_session_mode, set_session_mode, get_session_by_id, get_upcoming_events, archive_session",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/database.py",
      "id": "database"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "875:89"
      },
      "file": "core/database.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "875:89"
      },
      "file": "core/database.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "46:41"
      },
      "file": "core/database.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "46:41"
      },
      "file": "core/database.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1423:431"
      },
      "file": "core/database.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1423:431"
      },
      "file": "core/database.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Custom exceptions for the application.",
        "user_data_boundary": "hmmm"
      },
      "file": "core/exceptions.py",
      "id": "exceptions_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "SessionNotFoundError, InvalidFileUploadError, LLMServiceError, WebSearchError",
        "summary": "Custom exceptions for the application."
      },
      "file": "core/exceptions.py",
      "id": "exceptions"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "exceptions",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "SessionNotFoundError, InvalidFileUploadError, LLMServiceError, WebSearchError",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Custom exceptions for the application.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/exceptions.py",
      "id": "exceptions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:8"
      },
      "file": "core/exceptions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:8"
      },
      "file": "core/exceptions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:4"
      },
      "file": "core/exceptions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:4"
      },
      "file": "core/exceptions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "19:38"
      },
      "file": "core/exceptions.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "19:38"
      },
      "file": "core/exceptions.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/middleware.py",
      "id": "middleware_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "require_admin, SecurityHeadersMiddleware",
        "summary": "hmmm"
      },
      "file": "core/middleware.py",
      "id": "middleware"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "middleware",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "require_admin, SecurityHeadersMiddleware",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/middleware.py",
      "id": "middleware"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "14:3"
      },
      "file": "core/middleware.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "14:3"
      },
      "file": "core/middleware.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:2"
      },
      "file": "core/middleware.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:2"
      },
      "file": "core/middleware.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "60:59"
      },
      "file": "core/middleware.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "60:59"
      },
      "file": "core/middleware.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Pure data models \u2014 no database logic, no side effects.",
        "user_data_boundary": "hmmm"
      },
      "file": "core/models.py",
      "id": "models_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "set_session_manager, ChatMessage, Session",
        "summary": "Pure data models \u2014 no database logic, no side effects."
      },
      "file": "core/models.py",
      "id": "models"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "models",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "set_session_manager, ChatMessage, Session",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Pure data models \u2014 no database logic, no side effects.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/models.py",
      "id": "models"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "7:9"
      },
      "file": "core/models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "7:9"
      },
      "file": "core/models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:3"
      },
      "file": "core/models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:3"
      },
      "file": "core/models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "51:58"
      },
      "file": "core/models.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "51:58"
      },
      "file": "core/models.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Cross-platform OS compatibility helpers.",
        "user_data_boundary": "hmmm"
      },
      "file": "core/platform_compat.py",
      "id": "platform_compat_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "safe_chmod, detached_popen_kwargs, pid_alive, kill_process_tree, git_bash_path, find_bash, has_bash, which_tool, run_script_argv",
        "summary": "Cross-platform OS compatibility helpers."
      },
      "file": "core/platform_compat.py",
      "id": "platform_compat"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_windows_bash_fallbacks, _is_windows_bash_stub",
        "module_kind": "hmmm",
        "module_name": "platform_compat",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "safe_chmod, detached_popen_kwargs, pid_alive, kill_process_tree, git_bash_path, find_bash, has_bash, which_tool, run_script_argv",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Cross-platform OS compatibility helpers.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/platform_compat.py",
      "id": "platform_compat"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "43:11"
      },
      "file": "core/platform_compat.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "43:11"
      },
      "file": "core/platform_compat.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:9"
      },
      "file": "core/platform_compat.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:9"
      },
      "file": "core/platform_compat.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "155:94"
      },
      "file": "core/platform_compat.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "155:94"
      },
      "file": "core/platform_compat.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Session management \u2014 all session business logic and DB operations.",
        "user_data_boundary": "hmmm"
      },
      "file": "core/session_manager.py",
      "id": "session_manager_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "SessionManager",
        "summary": "Session management \u2014 all session business logic and DB operations."
      },
      "file": "core/session_manager.py",
      "id": "session_manager"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_message_timestamp_iso, _parse_msg_content",
        "module_kind": "hmmm",
        "module_name": "session_manager",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "SessionManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Session management \u2014 all session business logic and DB operations.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "core/session_manager.py",
      "id": "session_manager"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "183:23"
      },
      "file": "core/session_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "183:23"
      },
      "file": "core/session_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "core/session_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "core/session_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "455:142"
      },
      "file": "core/session_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "455:142"
      },
      "file": "core/session_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Small Odysseus scoped API helper for Codex terminal sessions.",
        "user_data_boundary": "hmmm"
      },
      "file": "integrations/claude/skills/odysseus/scripts/odysseus_api.py",
      "id": "odysseus_api_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "main",
        "summary": "Small Odysseus scoped API helper for Codex terminal sessions."
      },
      "file": "integrations/claude/skills/odysseus/scripts/odysseus_api.py",
      "id": "odysseus_api"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_usage, _config",
        "module_kind": "hmmm",
        "module_name": "odysseus_api",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Small Odysseus scoped API helper for Codex terminal sessions.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "integrations/claude/skills/odysseus/scripts/odysseus_api.py",
      "id": "odysseus_api"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "72:3"
      },
      "file": "integrations/claude/skills/odysseus/scripts/odysseus_api.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "72:3"
      },
      "file": "integrations/claude/skills/odysseus/scripts/odysseus_api.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:1"
      },
      "file": "integrations/claude/skills/odysseus/scripts/odysseus_api.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:1"
      },
      "file": "integrations/claude/skills/odysseus/scripts/odysseus_api.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "169:34"
      },
      "file": "integrations/claude/skills/odysseus/scripts/odysseus_api.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "169:34"
      },
      "file": "integrations/claude/skills/odysseus/scripts/odysseus_api.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Small Odysseus scoped API helper for Codex terminal sessions.",
        "user_data_boundary": "hmmm"
      },
      "file": "integrations/codex/scripts/odysseus_api.py",
      "id": "odysseus_api_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "main",
        "summary": "Small Odysseus scoped API helper for Codex terminal sessions."
      },
      "file": "integrations/codex/scripts/odysseus_api.py",
      "id": "odysseus_api"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_usage, _config",
        "module_kind": "hmmm",
        "module_name": "odysseus_api",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Small Odysseus scoped API helper for Codex terminal sessions.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "integrations/codex/scripts/odysseus_api.py",
      "id": "odysseus_api"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "72:3"
      },
      "file": "integrations/codex/scripts/odysseus_api.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "72:3"
      },
      "file": "integrations/codex/scripts/odysseus_api.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:1"
      },
      "file": "integrations/codex/scripts/odysseus_api.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:1"
      },
      "file": "integrations/codex/scripts/odysseus_api.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "169:34"
      },
      "file": "integrations/codex/scripts/odysseus_api.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "169:34"
      },
      "file": "integrations/codex/scripts/odysseus_api.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "network_boundary": "none",
        "owner": "hmmm",
        "storage_boundary": "none",
        "summary": "minimal vendored namespace exposing the msdmd parser to the a0p_skills runners",
        "user_data_boundary": "none"
      },
      "file": "interdependent_lib/__init__.py",
      "id": "interdependent_lib_pkg_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "minimal vendored namespace exposing the msdmd parser"
      },
      "file": "interdependent_lib/__init__.py",
      "id": "interdependent_lib_pkg"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "internal_surface": "none",
        "module_kind": "skill",
        "module_name": "interdependent_lib",
        "network_boundary": "none",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "remove interdependent_lib/ and a0p_skills/ from the tree",
        "rollout": "default_enabled",
        "storage_boundary": "none",
        "summary": "minimal vendored namespace exposing the msdmd parser to the a0p_skills runners",
        "tests": "hmmm",
        "user_data_boundary": "none"
      },
      "file": "interdependent_lib/__init__.py",
      "id": "interdependent_lib_pkg"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "interdependent_lib/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "interdependent_lib/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:1"
      },
      "file": "interdependent_lib/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:1"
      },
      "file": "interdependent_lib/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1:39"
      },
      "file": "interdependent_lib/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1:39"
      },
      "file": "interdependent_lib/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "network_boundary": "none",
        "owner": "hmmm",
        "storage_boundary": "read",
        "summary": "vendored msdmd parser package",
        "user_data_boundary": "none"
      },
      "file": "interdependent_lib/_msdmd/__init__.py",
      "id": "msdmd_pkg_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "parse_text, parse_file, walk_tree, marker_for",
        "summary": "vendored msdmd parser package"
      },
      "file": "interdependent_lib/_msdmd/__init__.py",
      "id": "msdmd_pkg"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "internal_surface": "none",
        "module_kind": "skill",
        "module_name": "_msdmd",
        "network_boundary": "none",
        "owner": "hmmm",
        "public_surface": "parse_text, parse_file, walk_tree, marker_for, parse, walk",
        "rollback": "remove interdependent_lib/_msdmd/ from the tree",
        "rollout": "default_enabled",
        "storage_boundary": "read",
        "summary": "vendored msdmd parser package (parse_text / parse_file / walk_tree / marker_for)",
        "tests": "hmmm",
        "user_data_boundary": "none"
      },
      "file": "interdependent_lib/_msdmd/__init__.py",
      "id": "msdmd_pkg"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "interdependent_lib/_msdmd/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "interdependent_lib/_msdmd/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "interdependent_lib/_msdmd/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "interdependent_lib/_msdmd/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:33"
      },
      "file": "interdependent_lib/_msdmd/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:33"
      },
      "file": "interdependent_lib/_msdmd/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "storage_boundary": "read",
        "summary": "canonical msdmd parser \u2014 line-for-line sync of skill-lib/msdmd/parsers/universal.py",
        "user_data_boundary": "none"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "msdmd_parser_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "boundaries": "auth:none, storage:read, network:none, user_data:none",
        "exposes": "parse_text, parse_file, walk_tree, marker_for",
        "owner": "a0p maintainer",
        "summary": "canonical msdmd parser \u2014 line-for-line sync of skill-lib/msdmd/parsers/universal.py"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "msdmd_parser"
    },
    {
      "block": "CONTRACTS",
      "fields": {
        "call": "hmmm",
        "class": "correctness",
        "given": "per the module's declared behaviour",
        "then": "the named callable returns without raising"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "test_parser"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "false",
        "auth_boundary": "none",
        "internal_surface": "_MARKERS, _DEFAULT_SKIP, _block_regex",
        "module_kind": "skill",
        "module_name": "parser",
        "network_boundary": "none",
        "owner": "a0p maintainer",
        "public_surface": "parse_text, parse_file, walk_tree, marker_for",
        "rollback": "revert to mine \u2014 last working sha in git history",
        "rollout": "default_enabled",
        "since": "2026-05-31",
        "storage_boundary": "read",
        "summary": "canonical msdmd parser \u2014 line-for-line sync of skill-lib/msdmd/parsers/universal.py",
        "tests": "hmmm",
        "user_data_boundary": "none"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "msdmd_parser"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "34:7"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "34:7"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:5"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:5"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "100:75"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "100:75"
      },
      "file": "interdependent_lib/_msdmd/parser.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/__init__.py",
      "id": "mcp_servers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "hmmm"
      },
      "file": "mcp_servers/__init__.py",
      "id": "mcp_servers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "mcp_servers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/__init__.py",
      "id": "mcp_servers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "mcp_servers/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "mcp_servers/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "mcp_servers/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "mcp_servers/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:32"
      },
      "file": "mcp_servers/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:32"
      },
      "file": "mcp_servers/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "_common.py",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/_common.py",
      "id": "common_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "truncate",
        "summary": "_common.py"
      },
      "file": "mcp_servers/_common.py",
      "id": "common"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "_common",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "truncate",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "_common.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/_common.py",
      "id": "common"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:1"
      },
      "file": "mcp_servers/_common.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:1"
      },
      "file": "mcp_servers/_common.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:1"
      },
      "file": "mcp_servers/_common.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:1"
      },
      "file": "mcp_servers/_common.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "11:39"
      },
      "file": "mcp_servers/_common.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "11:39"
      },
      "file": "mcp_servers/_common.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_server.py",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/email_server.py",
      "id": "email_server_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "list_tools, call_tool, run",
        "summary": "email_server.py"
      },
      "file": "mcp_servers/email_server.py",
      "id": "email_server"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_b, _q, _uid_fetch_rows, _clean_header_value, _db_path, _list_accounts_raw, _resolve_account, _load_config, _imap_connect, _detect_sent_folder, _folder_name_from_list_line, _list_folder_lines, _resolve_folder, _folder_role_from_name, _decode_header, _extract_text, _get_cached_summaries, _list_emails, _result_sort_time, _list_emails_across_accounts, _search_emails, _list_attachments_from_msg, _extract_attachment_to_disk, _read_email, _read_email_across_accounts, _smtp_ready, _resolve_send_config, _smtp_connect, _send_email, _reply_to_email, _set_flag, _bulk_set_flag, _bulk_move, _search_uids, _move_message, _delete_email, _archive_email, _download_attachment",
        "module_kind": "service",
        "module_name": "email_server",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "list_tools, call_tool, run",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_server.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/email_server.py",
      "id": "email_server"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "483:41"
      },
      "file": "mcp_servers/email_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "483:41"
      },
      "file": "mcp_servers/email_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "21:3"
      },
      "file": "mcp_servers/email_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "21:3"
      },
      "file": "mcp_servers/email_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1368:133"
      },
      "file": "mcp_servers/email_server.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1368:133"
      },
      "file": "mcp_servers/email_server.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "image_gen_server.py",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/image_gen_server.py",
      "id": "image_gen_server_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "list_tools, call_tool, run",
        "summary": "image_gen_server.py"
      },
      "file": "mcp_servers/image_gen_server.py",
      "id": "image_gen_server"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "image_gen_server",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "list_tools, call_tool, run",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "image_gen_server.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/image_gen_server.py",
      "id": "image_gen_server"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "50:3"
      },
      "file": "mcp_servers/image_gen_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "50:3"
      },
      "file": "mcp_servers/image_gen_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:3"
      },
      "file": "mcp_servers/image_gen_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:3"
      },
      "file": "mcp_servers/image_gen_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "132:43"
      },
      "file": "mcp_servers/image_gen_server.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "132:43"
      },
      "file": "mcp_servers/image_gen_server.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "memory_server.py",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/memory_server.py",
      "id": "memory_server_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "list_tools, call_tool, run",
        "summary": "memory_server.py"
      },
      "file": "mcp_servers/memory_server.py",
      "id": "memory_server"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_ensure_init",
        "module_kind": "service",
        "module_name": "memory_server",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "list_tools, call_tool, run",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "memory_server.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/memory_server.py",
      "id": "memory_server"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "74:4"
      },
      "file": "mcp_servers/memory_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "74:4"
      },
      "file": "mcp_servers/memory_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:3"
      },
      "file": "mcp_servers/memory_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:3"
      },
      "file": "mcp_servers/memory_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "174:39"
      },
      "file": "mcp_servers/memory_server.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "174:39"
      },
      "file": "mcp_servers/memory_server.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "rag_server.py",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/rag_server.py",
      "id": "rag_server_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "list_tools, call_tool, run",
        "summary": "rag_server.py"
      },
      "file": "mcp_servers/rag_server.py",
      "id": "rag_server"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_ensure_init",
        "module_kind": "service",
        "module_name": "rag_server",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "list_tools, call_tool, run",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "rag_server.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "mcp_servers/rag_server.py",
      "id": "rag_server"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "52:4"
      },
      "file": "mcp_servers/rag_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "52:4"
      },
      "file": "mcp_servers/rag_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:3"
      },
      "file": "mcp_servers/rag_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:3"
      },
      "file": "mcp_servers/rag_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "123:45"
      },
      "file": "mcp_servers/rag_server.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "123:45"
      },
      "file": "mcp_servers/rag_server.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/__init__.py",
      "id": "routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "hmmm"
      },
      "file": "routes/__init__.py",
      "id": "routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/__init__.py",
      "id": "routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "routes/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "routes/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "routes/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "routes/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:32"
      },
      "file": "routes/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:32"
      },
      "file": "routes/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Admin Danger Zone \u2014 per-category wipes.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/admin_wipe_routes.py",
      "id": "admin_wipe_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_admin_wipe_routes",
        "summary": "Admin Danger Zone \u2014 per-category wipes."
      },
      "file": "routes/admin_wipe_routes.py",
      "id": "admin_wipe_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_wipe_memory_files, _rmtree_quiet",
        "module_kind": "route",
        "module_name": "admin_wipe_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_admin_wipe_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Admin Danger Zone \u2014 per-category wipes.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/admin_wipe_routes.py",
      "id": "admin_wipe_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "62:4"
      },
      "file": "routes/admin_wipe_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "62:4"
      },
      "file": "routes/admin_wipe_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:1"
      },
      "file": "routes/admin_wipe_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:1"
      },
      "file": "routes/admin_wipe_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "128:58"
      },
      "file": "routes/admin_wipe_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "128:58"
      },
      "file": "routes/admin_wipe_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "API Token management routes \u2014 /api/tokens/*.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/api_token_routes.py",
      "id": "api_token_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_api_token_routes",
        "summary": "API Token management routes \u2014 /api/tokens/*."
      },
      "file": "routes/api_token_routes.py",
      "id": "api_token_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_normalize_scopes",
        "module_kind": "route",
        "module_name": "api_token_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_api_token_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "API Token management routes \u2014 /api/tokens/*.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/api_token_routes.py",
      "id": "api_token_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "60:9"
      },
      "file": "routes/api_token_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "60:9"
      },
      "file": "routes/api_token_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "routes/api_token_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "routes/api_token_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "164:34"
      },
      "file": "routes/api_token_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "164:34"
      },
      "file": "routes/api_token_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Personal assistant routes \u2014 resolve the per-user singleton, read/write",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/assistant_routes.py",
      "id": "assistant_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "CheckInUpdate, AssistantSettingsUpdate, setup_assistant_routes",
        "summary": "Personal assistant routes \u2014 resolve the per-user singleton, read/write"
      },
      "file": "routes/assistant_routes.py",
      "id": "assistant_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_crew_to_dict, _task_to_checkin_dict",
        "module_kind": "route",
        "module_name": "assistant_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "CheckInUpdate, AssistantSettingsUpdate, setup_assistant_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Personal assistant routes \u2014 resolve the per-user singleton, read/write",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/assistant_routes.py",
      "id": "assistant_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "78:13"
      },
      "file": "routes/assistant_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "78:13"
      },
      "file": "routes/assistant_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:3"
      },
      "file": "routes/assistant_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:3"
      },
      "file": "routes/assistant_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "263:60"
      },
      "file": "routes/assistant_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "263:60"
      },
      "file": "routes/assistant_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Authentication routes \u2014 login, logout, signup, status, user management.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/auth_routes.py",
      "id": "auth_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "LoginRequest, SetupRequest, SignupRequest, ChangePasswordRequest, CreateUserRequest, DeleteUserRequest, RenameUserRequest, SetOpenRegistrationRequest, setup_auth_routes",
        "summary": "Authentication routes \u2014 login, logout, signup, status, user management."
      },
      "file": "routes/auth_routes.py",
      "id": "auth_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "auth_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "LoginRequest, SetupRequest, SignupRequest, ChangePasswordRequest, CreateUserRequest, DeleteUserRequest, RenameUserRequest, SetOpenRegistrationRequest, setup_auth_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Authentication routes \u2014 login, logout, signup, status, user management.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/auth_routes.py",
      "id": "auth_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "236:37"
      },
      "file": "routes/auth_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "236:37"
      },
      "file": "routes/auth_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "18:9"
      },
      "file": "routes/auth_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "18:9"
      },
      "file": "routes/auth_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "479:111"
      },
      "file": "routes/auth_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "479:111"
      },
      "file": "routes/auth_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Backup routes \u2014 export/import user data (memories, presets, settings, skills, preferences).",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/backup_routes.py",
      "id": "backup_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_backup_routes",
        "summary": "Backup routes \u2014 export/import user data (memories, presets, settings, skills, preferences)."
      },
      "file": "routes/backup_routes.py",
      "id": "backup_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "backup_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_backup_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Backup routes \u2014 export/import user data (memories, presets, settings, skills, preferences).",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/backup_routes.py",
      "id": "backup_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "68:3"
      },
      "file": "routes/backup_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "68:3"
      },
      "file": "routes/backup_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:1"
      },
      "file": "routes/backup_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:1"
      },
      "file": "routes/backup_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "115:53"
      },
      "file": "routes/backup_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "115:53"
      },
      "file": "routes/backup_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Calendar routes \u2014 local SQLite-backed calendar CRUD.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/calendar_routes.py",
      "id": "calendar_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "EventCreate, EventUpdate, parse_due_for_user, setup_calendar_routes",
        "summary": "Calendar routes \u2014 local SQLite-backed calendar CRUD."
      },
      "file": "routes/calendar_routes.py",
      "id": "calendar_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_ics_naive_dtstart, _require_user, _get_or_404_calendar, _get_or_404_event, _ics_escape, _safe_ics_filename, _resolve_base_uid, _ensure_default_calendar, _parse_dt_pair, _parse_dt, _event_to_dict, _expand_rrule",
        "module_kind": "route",
        "module_name": "calendar_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "EventCreate, EventUpdate, parse_due_for_user, setup_calendar_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Calendar routes \u2014 local SQLite-backed calendar CRUD.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/calendar_routes.py",
      "id": "calendar_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "459:40"
      },
      "file": "routes/calendar_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "459:40"
      },
      "file": "routes/calendar_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "52:4"
      },
      "file": "routes/calendar_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "52:4"
      },
      "file": "routes/calendar_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1140:270"
      },
      "file": "routes/calendar_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1140:270"
      },
      "file": "routes/calendar_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared helpers for chat routes \u2014 context building, post-response tasks, auth resolution.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/chat_helpers.py",
      "id": "chat_helpers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "PresetInfo, PreprocessedMessage, ChatContext, needs_auto_name, auto_name_session, try_fallback_endpoint, extract_preset, preprocess, add_user_message, fire_message_event, resolve_session_auth, build_chat_context, accumulate_token_usage, clean_thinking_for_save, save_assistant_response, run_post_response_tasks",
        "summary": "Shared helpers for chat routes \u2014 context building, post-response tasks, auth resolution."
      },
      "file": "routes/chat_helpers.py",
      "id": "chat_helpers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_enforce_chat_privileges, _session_url_matches_endpoint, _match_cached_model_id, _normalize_model_id_from_cache, _normalize_thinking, _extract_thinking_meta",
        "module_kind": "route",
        "module_name": "chat_helpers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "PresetInfo, PreprocessedMessage, ChatContext, needs_auto_name, auto_name_session, try_fallback_endpoint, extract_preset, preprocess, add_user_message, fire_message_event, resolve_session_auth, build_chat_context, accumulate_token_usage, clean_thinking_for_save, save_assistant_response, run_post_response_tasks",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared helpers for chat routes \u2014 context building, post-response tasks, auth resolution.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/chat_helpers.py",
      "id": "chat_helpers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "218:22"
      },
      "file": "routes/chat_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "218:22"
      },
      "file": "routes/chat_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "38:16"
      },
      "file": "routes/chat_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "38:16"
      },
      "file": "routes/chat_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "678:158"
      },
      "file": "routes/chat_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "678:158"
      },
      "file": "routes/chat_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Chat routes \u2014 /api/chat, /api/chat_stream, /api/inject_context, /api/search.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/chat_routes.py",
      "id": "chat_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_chat_routes",
        "summary": "Chat routes \u2014 /api/chat, /api/chat_stream, /api/inject_context, /api/search."
      },
      "file": "routes/chat_routes.py",
      "id": "chat_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_stream_set, _session_url_matches_endpoint, _clear_orphaned_session_endpoint, _endpoint_cache_contains_model, _is_image_generation_session, _recover_empty_session_model, _set_user_time_from_request",
        "module_kind": "route",
        "module_name": "chat_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_chat_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Chat routes \u2014 /api/chat, /api/chat_stream, /api/inject_context, /api/search.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/chat_routes.py",
      "id": "chat_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "383:16"
      },
      "file": "routes/chat_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "383:16"
      },
      "file": "routes/chat_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "45:1"
      },
      "file": "routes/chat_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "45:1"
      },
      "file": "routes/chat_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "999:264"
      },
      "file": "routes/chat_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "999:264"
      },
      "file": "routes/chat_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Routes for cleanup operations.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/cleanup_routes.py",
      "id": "cleanup_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_cleanup_routes",
        "summary": "Routes for cleanup operations."
      },
      "file": "routes/cleanup_routes.py",
      "id": "cleanup_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "cleanup_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_cleanup_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Routes for cleanup operations.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/cleanup_routes.py",
      "id": "cleanup_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "12:3"
      },
      "file": "routes/cleanup_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "12:3"
      },
      "file": "routes/cleanup_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "routes/cleanup_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "routes/cleanup_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "30:53"
      },
      "file": "routes/cleanup_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "30:53"
      },
      "file": "routes/cleanup_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Codex integration routes.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/codex_routes.py",
      "id": "codex_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_codex_routes, setup_claude_routes",
        "summary": "Codex integration routes."
      },
      "file": "routes/codex_routes.py",
      "id": "codex_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_as_owner, _scope_owner, _find_endpoint",
        "module_kind": "route",
        "module_name": "codex_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_codex_routes, setup_claude_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Codex integration routes.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/codex_routes.py",
      "id": "codex_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "277:36"
      },
      "file": "routes/codex_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "277:36"
      },
      "file": "routes/codex_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "34:2"
      },
      "file": "routes/codex_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "34:2"
      },
      "file": "routes/codex_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "640:110"
      },
      "file": "routes/codex_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "640:110"
      },
      "file": "routes/codex_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Model A/B comparison routes.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/compare_routes.py",
      "id": "compare_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "RecordVoteRequest, setup_compare_routes",
        "summary": "Model A/B comparison routes."
      },
      "file": "routes/compare_routes.py",
      "id": "compare_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_owned_endpoint_by_url",
        "module_kind": "route",
        "module_name": "compare_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "RecordVoteRequest, setup_compare_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Model A/B comparison routes.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/compare_routes.py",
      "id": "compare_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "73:8"
      },
      "file": "routes/compare_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "73:8"
      },
      "file": "routes/compare_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "14:2"
      },
      "file": "routes/compare_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "14:2"
      },
      "file": "routes/compare_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "203:75"
      },
      "file": "routes/compare_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "203:75"
      },
      "file": "routes/compare_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "contacts_routes.py",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/contacts_routes.py",
      "id": "contacts_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_contacts_routes",
        "summary": "contacts_routes.py"
      },
      "file": "routes/contacts_routes.py",
      "id": "contacts_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_load_settings, _save_settings, _get_carddav_config, _carddav_configured, _validate_carddav_url, _carddav_base_url, _normalize_contact, _load_local_contacts, _save_local_contacts, _vunesc, _parse_vcards, _vesc, _build_vcard, _abs_url, _fetch_via_report, _fetch_contacts, _resolve_resource_url, _create_contact, _vcard_url, _import_vcards, _import_csv_contacts, _contacts_to_vcf, _contacts_to_csv, _update_contact, _delete_contact",
        "module_kind": "route",
        "module_name": "contacts_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_contacts_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "contacts_routes.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/contacts_routes.py",
      "id": "contacts_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "290:37"
      },
      "file": "routes/contacts_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "290:37"
      },
      "file": "routes/contacts_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "21:1"
      },
      "file": "routes/contacts_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "21:1"
      },
      "file": "routes/contacts_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "642:128"
      },
      "file": "routes/contacts_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "642:128"
      },
      "file": "routes/contacts_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "cookbook_helpers.py \u2014 validators + small helpers shared by the cookbook routes.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/cookbook_helpers.py",
      "id": "cookbook_helpers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ModelDownloadRequest, ServeRequest",
        "summary": "cookbook_helpers.py \u2014 validators + small helpers shared by the cookbook routes."
      },
      "file": "routes/cookbook_helpers.py",
      "id": "cookbook_helpers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_git_bash_path, _validate_repo_id, _validate_serve_model_id, _validate_include, _validate_remote_host, _validate_token, _validate_local_dir, _validate_ssh_port, _validate_gpus, _shell_path, _local_tooling_path_export, _pip_install_no_cache, _pip_install_attempt, _pip_install_fallback_chain, _venv_safe_local_pip_install_cmd, _user_shell_path_bootstrap, _cached_model_scan_script, _ps_squote, _bash_squote, _ollama_bind_from_cmd, _check_serve_binary, _validate_serve_cmd, _append_serve_preflight_exit_lines, _append_vllm_linux_preflight_lines, _append_serve_exit_code_lines, _append_llama_cpp_linux_accel_build_lines, _llama_cpp_rebuild_cmd, _parse_serve_phase, _ssh, _safe_env_prefix, _ssh_ps, _diagnose_serve_output",
        "module_kind": "route",
        "module_name": "cookbook_helpers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ModelDownloadRequest, ServeRequest",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "cookbook_helpers.py \u2014 validators + small helpers shared by the cookbook routes.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/cookbook_helpers.py",
      "id": "cookbook_helpers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "192:34"
      },
      "file": "routes/cookbook_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "192:34"
      },
      "file": "routes/cookbook_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:2"
      },
      "file": "routes/cookbook_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:2"
      },
      "file": "routes/cookbook_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "688:219"
      },
      "file": "routes/cookbook_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "688:219"
      },
      "file": "routes/cookbook_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Cookbook routes \u2014 model download, serve, cache scanning, and cookbook state sync.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/cookbook_routes.py",
      "id": "cookbook_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_cookbook_routes",
        "summary": "Cookbook routes \u2014 model download, serve, cache scanning, and cookbook state sync."
      },
      "file": "routes/cookbook_routes.py",
      "id": "cookbook_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "cookbook_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_cookbook_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Cookbook routes \u2014 model download, serve, cache scanning, and cookbook state sync.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/cookbook_routes.py",
      "id": "cookbook_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "705:38"
      },
      "file": "routes/cookbook_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "705:38"
      },
      "file": "routes/cookbook_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "45:1"
      },
      "file": "routes/cookbook_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "45:1"
      },
      "file": "routes/cookbook_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1827:434"
      },
      "file": "routes/cookbook_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1827:434"
      },
      "file": "routes/cookbook_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "GitHub Copilot device-flow login.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/copilot_routes.py",
      "id": "copilot_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_copilot_routes",
        "summary": "GitHub Copilot device-flow login."
      },
      "file": "routes/copilot_routes.py",
      "id": "copilot_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_prune_expired, _provision_endpoint",
        "module_kind": "route",
        "module_name": "copilot_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_copilot_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "GitHub Copilot device-flow login.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/copilot_routes.py",
      "id": "copilot_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "56:6"
      },
      "file": "routes/copilot_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "56:6"
      },
      "file": "routes/copilot_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:1"
      },
      "file": "routes/copilot_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:1"
      },
      "file": "routes/copilot_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "160:70"
      },
      "file": "routes/copilot_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "160:70"
      },
      "file": "routes/copilot_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Diagnostics routes \u2014 /api/db/stats, /api/rag/stats, /api/test/youtube, /api/test-research.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/diagnostics_routes.py",
      "id": "diagnostics_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_diagnostics_routes",
        "summary": "Diagnostics routes \u2014 /api/db/stats, /api/rag/stats, /api/test/youtube, /api/test-research."
      },
      "file": "routes/diagnostics_routes.py",
      "id": "diagnostics_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "diagnostics_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_diagnostics_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Diagnostics routes \u2014 /api/db/stats, /api/rag/stats, /api/test/youtube, /api/test-research.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/diagnostics_routes.py",
      "id": "diagnostics_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "21:5"
      },
      "file": "routes/diagnostics_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "21:5"
      },
      "file": "routes/diagnostics_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "routes/diagnostics_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "routes/diagnostics_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "63:33"
      },
      "file": "routes/diagnostics_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "63:33"
      },
      "file": "routes/diagnostics_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "document_helpers.py \u2014 Pydantic models, doc serializers, owner gating, file-locator helpers shared with docu...",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/document_helpers.py",
      "id": "document_helpers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "DocumentCreate, DocumentUpdate, DocumentPatch",
        "summary": "document_helpers.py \u2014 Pydantic models, doc serializers, owner gating, file-locator helpers shared with docu..."
      },
      "file": "routes/document_helpers.py",
      "id": "document_helpers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_doc_to_dict, _version_to_dict, _verify_doc_owner, _owner_session_filter, _slug, _upload_path_inside, _resolve_user_upload_path, _locate_upload, _assert_pdf_marker_upload_owned, _derive_title",
        "module_kind": "route",
        "module_name": "document_helpers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "DocumentCreate, DocumentUpdate, DocumentPatch",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "document_helpers.py \u2014 Pydantic models, doc serializers, owner gating, file-locator helpers shared with docu...",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/document_helpers.py",
      "id": "document_helpers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "42:13"
      },
      "file": "routes/document_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "42:13"
      },
      "file": "routes/document_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:3"
      },
      "file": "routes/document_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:3"
      },
      "file": "routes/document_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "159:67"
      },
      "file": "routes/document_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "159:67"
      },
      "file": "routes/document_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Document routes \u2014 CRUD for living documents with version history.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/document_routes.py",
      "id": "document_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_document_routes",
        "summary": "Document routes \u2014 CRUD for living documents with version history."
      },
      "file": "routes/document_routes.py",
      "id": "document_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_aggregate_language_facets",
        "module_kind": "route",
        "module_name": "document_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_document_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Document routes \u2014 CRUD for living documents with version history.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/document_routes.py",
      "id": "document_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "589:27"
      },
      "file": "routes/document_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "589:27"
      },
      "file": "routes/document_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "76:1"
      },
      "file": "routes/document_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "76:1"
      },
      "file": "routes/document_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1354:213"
      },
      "file": "routes/document_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1354:213"
      },
      "file": "routes/document_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Editor draft routes \u2014 persisted in-progress gallery-editor sessions.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/editor_draft_routes.py",
      "id": "editor_draft_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "DraftCreate, DraftUpdate, setup_editor_draft_routes",
        "summary": "Editor draft routes \u2014 persisted in-progress gallery-editor sessions."
      },
      "file": "routes/editor_draft_routes.py",
      "id": "editor_draft_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_owns, _summary, _load_payload",
        "module_kind": "route",
        "module_name": "editor_draft_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "DraftCreate, DraftUpdate, setup_editor_draft_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Editor draft routes \u2014 persisted in-progress gallery-editor sessions.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/editor_draft_routes.py",
      "id": "editor_draft_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "60:11"
      },
      "file": "routes/editor_draft_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "60:11"
      },
      "file": "routes/editor_draft_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:3"
      },
      "file": "routes/editor_draft_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:3"
      },
      "file": "routes/editor_draft_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "148:48"
      },
      "file": "routes/editor_draft_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "148:48"
      },
      "file": "routes/editor_draft_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_helpers.py",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/email_helpers.py",
      "id": "email_helpers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "require_owner, require_user, attachment_extract_dir, SendEmailRequest, ExtractStyleRequest",
        "summary": "email_helpers.py"
      },
      "file": "routes/email_helpers.py",
      "id": "email_helpers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_smtp_security_mode, _send_smtp_message, _strip_think, _extract_reply, _apply_email_style_mechanics, _require_auth, _assert_owns_account, _q, _attach_compose_uploads, _cleanup_compose_uploads, _email_cache_owner_clause, _ensure_owner_scoped_email_cache_table, _init_scheduled_db, _load_settings, _save_settings, _get_email_config, _list_email_accounts, _coerce_imap_timeout_seconds, _open_imap_connection, _imap_connect, _imap, _decode_header, _detect_sent_folder, _detect_drafts_folder, _detect_spam_folder, _imap_move, _extract_attachment_text, _list_attachments_from_msg, _extract_attachment_to_disk, _extract_html, _extract_text, _fetch_sender_thread_context, _pre_retrieve_context",
        "module_kind": "route",
        "module_name": "email_helpers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "require_owner, require_user, attachment_extract_dir, SendEmailRequest, ExtractStyleRequest",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_helpers.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/email_helpers.py",
      "id": "email_helpers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "364:39"
      },
      "file": "routes/email_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "364:39"
      },
      "file": "routes/email_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "39:5"
      },
      "file": "routes/email_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "39:5"
      },
      "file": "routes/email_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "938:406"
      },
      "file": "routes/email_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "938:406"
      },
      "file": "routes/email_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_pollers.py",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/email_pollers.py",
      "id": "email_pollers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "email_pollers.py"
      },
      "file": "routes/email_pollers.py",
      "id": "email_pollers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_owner_for_email_account, _emit_progress, _run_auto_summarize_once, _latest_inbox_fallback_uids, _auto_summarize_pass, _auto_summarize_pass_single, _auto_summarize_poller, _scheduled_poll_once, _scheduled_email_poller, _inprocess_pollers_enabled, _start_poller",
        "module_kind": "route",
        "module_name": "email_pollers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_pollers.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/email_pollers.py",
      "id": "email_pollers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "365:12"
      },
      "file": "routes/email_pollers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "365:12"
      },
      "file": "routes/email_pollers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "35:0"
      },
      "file": "routes/email_pollers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "35:0"
      },
      "file": "routes/email_pollers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "392:708"
      },
      "file": "routes/email_pollers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "392:708"
      },
      "file": "routes/email_pollers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_routes.py",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/email_routes.py",
      "id": "email_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_email_routes",
        "summary": "email_routes.py"
      },
      "file": "routes/email_routes.py",
      "id": "email_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_email_tag_owner_aliases, _email_tag_owner_clause, _record_email_received_events, _folder_name_from_list_line, _list_imap_folders, _resolve_mail_folder, _folder_role_from_name, _uid_bytes, _uid_exists, _imap_uid_search, _imap_uid_fetch, _uid_from_fetch_meta, _smtp_ready, _resolve_send_config, _store_email_flag, _move_email_message, _apply_odysseus_headers, _envelope_recipients, _md_to_email_html, _EmailHtmlSanitizer, _sanitize_email_html",
        "module_kind": "route",
        "module_name": "email_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_email_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_routes.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/email_routes.py",
      "id": "email_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1084:83"
      },
      "file": "routes/email_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1084:83"
      },
      "file": "routes/email_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "85:1"
      },
      "file": "routes/email_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "85:1"
      },
      "file": "routes/email_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2500:492"
      },
      "file": "routes/email_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2500:492"
      },
      "file": "routes/email_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Routes for managing local fastembed embedding models and custom endpoints.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/embedding_routes.py",
      "id": "embedding_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_embedding_routes",
        "summary": "Routes for managing local fastembed embedding models and custom endpoints."
      },
      "file": "routes/embedding_routes.py",
      "id": "embedding_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_cache_dir, _model_cache_name, _model_cache_path, _is_downloaded, _active_model, _dir_size_mb, _load_custom_endpoint, _save_custom_endpoint",
        "module_kind": "route",
        "module_name": "embedding_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_embedding_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Routes for managing local fastembed embedding models and custom endpoints.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/embedding_routes.py",
      "id": "embedding_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "97:16"
      },
      "file": "routes/embedding_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "97:16"
      },
      "file": "routes/embedding_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "22:1"
      },
      "file": "routes/embedding_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "22:1"
      },
      "file": "routes/embedding_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "260:72"
      },
      "file": "routes/embedding_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "260:72"
      },
      "file": "routes/embedding_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/emoji_routes.py",
      "id": "emoji_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_emoji_routes",
        "summary": "hmmm"
      },
      "file": "routes/emoji_routes.py",
      "id": "emoji_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_is_safe_svg",
        "module_kind": "route",
        "module_name": "emoji_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_emoji_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/emoji_routes.py",
      "id": "emoji_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "31:4"
      },
      "file": "routes/emoji_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "31:4"
      },
      "file": "routes/emoji_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:1"
      },
      "file": "routes/emoji_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:1"
      },
      "file": "routes/emoji_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "74:52"
      },
      "file": "routes/emoji_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "74:52"
      },
      "file": "routes/emoji_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Custom font discovery \u2014 lists user-supplied font files in static/fonts/custom/.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/font_routes.py",
      "id": "font_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_font_routes",
        "summary": "Custom font discovery \u2014 lists user-supplied font files in static/fonts/custom/."
      },
      "file": "routes/font_routes.py",
      "id": "font_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_split_family_token, _derive_family",
        "module_kind": "route",
        "module_name": "font_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_font_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Custom font discovery \u2014 lists user-supplied font files in static/fonts/custom/.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/font_routes.py",
      "id": "font_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "15:4"
      },
      "file": "routes/font_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "15:4"
      },
      "file": "routes/font_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "routes/font_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "routes/font_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "40:38"
      },
      "file": "routes/font_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "40:38"
      },
      "file": "routes/font_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "gallery_helpers.py \u2014 extracted helpers, models, and small utilities.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/gallery_helpers.py",
      "id": "gallery_helpers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "GalleryPatch",
        "summary": "gallery_helpers.py \u2014 extracted helpers, models, and small utilities."
      },
      "file": "routes/gallery_helpers.py",
      "id": "gallery_helpers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_extract_exif, _image_to_dict, _owner_filter, _human_size",
        "module_kind": "route",
        "module_name": "gallery_helpers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "GalleryPatch",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "gallery_helpers.py \u2014 extracted helpers, models, and small utilities.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/gallery_helpers.py",
      "id": "gallery_helpers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "20:5"
      },
      "file": "routes/gallery_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "20:5"
      },
      "file": "routes/gallery_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:1"
      },
      "file": "routes/gallery_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:1"
      },
      "file": "routes/gallery_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "91:59"
      },
      "file": "routes/gallery_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "91:59"
      },
      "file": "routes/gallery_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Gallery routes \u2014 browsable library for photos and AI-generated images.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/gallery_routes.py",
      "id": "gallery_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_gallery_routes",
        "summary": "Gallery routes \u2014 browsable library for photos and AI-generated images."
      },
      "file": "routes/gallery_routes.py",
      "id": "gallery_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_sanitize_gallery_filename, _gallery_image_path",
        "module_kind": "route",
        "module_name": "gallery_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_gallery_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Gallery routes \u2014 browsable library for photos and AI-generated images.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/gallery_routes.py",
      "id": "gallery_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "710:37"
      },
      "file": "routes/gallery_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "710:37"
      },
      "file": "routes/gallery_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "67:1"
      },
      "file": "routes/gallery_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "67:1"
      },
      "file": "routes/gallery_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1462:266"
      },
      "file": "routes/gallery_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1462:266"
      },
      "file": "routes/gallery_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "History routes \u2014 session history, truncation, fork, conversation topics.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/history_routes.py",
      "id": "history_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_history_routes",
        "summary": "History routes \u2014 session history, truncation, fork, conversation topics."
      },
      "file": "routes/history_routes.py",
      "id": "history_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_merge_continue_rows_to_delete",
        "module_kind": "route",
        "module_name": "history_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_history_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "History routes \u2014 session history, truncation, fork, conversation topics.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/history_routes.py",
      "id": "history_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "249:13"
      },
      "file": "routes/history_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "249:13"
      },
      "file": "routes/history_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "23:1"
      },
      "file": "routes/history_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "23:1"
      },
      "file": "routes/history_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "533:87"
      },
      "file": "routes/history_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "533:87"
      },
      "file": "routes/history_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/hwfit_routes.py",
      "id": "hwfit_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_hwfit_routes",
        "summary": "hmmm"
      },
      "file": "routes/hwfit_routes.py",
      "id": "hwfit_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_apply_manual_hardware",
        "module_kind": "route",
        "module_name": "hwfit_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_hwfit_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/hwfit_routes.py",
      "id": "hwfit_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "65:6"
      },
      "file": "routes/hwfit_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "65:6"
      },
      "file": "routes/hwfit_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "routes/hwfit_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "routes/hwfit_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "203:89"
      },
      "file": "routes/hwfit_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "203:89"
      },
      "file": "routes/hwfit_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "MCP (Model Context Protocol) server management routes.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/mcp_routes.py",
      "id": "mcp_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_mcp_routes",
        "summary": "MCP (Model Context Protocol) server management routes."
      },
      "file": "routes/mcp_routes.py",
      "id": "mcp_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_mcp_oauth_base_dir, _resolve_mcp_oauth_path, _sanitize_mcp_oauth_config, _mcp_oauth_token_missing, _apply_mcp_oauth_env, _load_disabled_map, _oauth_authorize_page, _oauth_result_page",
        "module_kind": "route",
        "module_name": "mcp_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_mcp_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "MCP (Model Context Protocol) server management routes.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/mcp_routes.py",
      "id": "mcp_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "219:21"
      },
      "file": "routes/mcp_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "219:21"
      },
      "file": "routes/mcp_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "16:1"
      },
      "file": "routes/mcp_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "16:1"
      },
      "file": "routes/mcp_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "562:79"
      },
      "file": "routes/mcp_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "562:79"
      },
      "file": "routes/mcp_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/memory_routes.py",
      "id": "memory_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_memory_routes",
        "summary": "hmmm"
      },
      "file": "routes/memory_routes.py",
      "id": "memory_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_strip_list_prefix",
        "module_kind": "route",
        "module_name": "memory_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_memory_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/memory_routes.py",
      "id": "memory_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "167:18"
      },
      "file": "routes/memory_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "167:18"
      },
      "file": "routes/memory_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "26:1"
      },
      "file": "routes/memory_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "26:1"
      },
      "file": "routes/memory_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "419:89"
      },
      "file": "routes/memory_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "419:89"
      },
      "file": "routes/memory_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Routes for model and provider management.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/model_routes.py",
      "id": "model_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_model_routes",
        "summary": "Routes for model and provider management."
      },
      "file": "routes/model_routes.py",
      "id": "model_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_speech_settings_using_endpoint, _clear_speech_settings_for_endpoint, _endpoint_settings_using_endpoint, _clear_endpoint_settings_for_endpoint, _clear_user_pref_endpoint_refs, _docker_host_gateway_reachable, _container_loopback_reachable, _rewrite_loopback_for_docker, _match_provider_curated, _curate_models, _truthy, _normalize_endpoint_kind, _normalize_refresh_mode, _endpoint_kind, _endpoint_refresh_mode, _endpoint_refresh_interval, _endpoint_refresh_timeout, _manual_refresh_timeout, _parse_model_list, _parse_positive_int, _explicit_model_list_timeout, _cached_model_ids, _hidden_model_ids, _is_ollama_base, _is_chat_model, _probe_single_model, _classify_endpoint, _effective_endpoint_kind, _probe_endpoint, _ping_endpoint, _model_endpoint_error_message, _normalize_model_ids, _merge_model_ids, _visible_models, _api_key_fingerprint",
        "module_kind": "route",
        "module_name": "model_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_model_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Routes for model and provider management.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/model_routes.py",
      "id": "model_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "656:70"
      },
      "file": "routes/model_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "656:70"
      },
      "file": "routes/model_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "43:1"
      },
      "file": "routes/model_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "43:1"
      },
      "file": "routes/model_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1679:282"
      },
      "file": "routes/model_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1679:282"
      },
      "file": "routes/model_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Google Keep-style notes / checklists API.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/note_routes.py",
      "id": "note_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "NoteCreate, NoteUpdate, dispatch_reminder, setup_note_routes",
        "summary": "Google Keep-style notes / checklists API."
      },
      "file": "routes/note_routes.py",
      "id": "note_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_note_to_dict",
        "module_kind": "route",
        "module_name": "note_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "NoteCreate, NoteUpdate, dispatch_reminder, setup_note_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Google Keep-style notes / checklists API.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/note_routes.py",
      "id": "note_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "231:16"
      },
      "file": "routes/note_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "231:16"
      },
      "file": "routes/note_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "37:4"
      },
      "file": "routes/note_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "37:4"
      },
      "file": "routes/note_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "632:174"
      },
      "file": "routes/note_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "632:174"
      },
      "file": "routes/note_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Routes for personal documents management.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/personal_routes.py",
      "id": "personal_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_personal_routes",
        "summary": "Routes for personal documents management."
      },
      "file": "routes/personal_routes.py",
      "id": "personal_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_personal_upload_dir_for_owner, _unique_personal_upload_path",
        "module_kind": "route",
        "module_name": "personal_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_personal_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Routes for personal documents management.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/personal_routes.py",
      "id": "personal_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "91:11"
      },
      "file": "routes/personal_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "91:11"
      },
      "file": "routes/personal_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "routes/personal_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "routes/personal_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "211:78"
      },
      "file": "routes/personal_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "211:78"
      },
      "file": "routes/personal_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "User preferences API \u2014 per-user key/value store backed by a JSON file.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/prefs_routes.py",
      "id": "prefs_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_prefs_routes",
        "summary": "User preferences API \u2014 per-user key/value store backed by a JSON file."
      },
      "file": "routes/prefs_routes.py",
      "id": "prefs_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_load, _save, _load_for_user, _save_for_user",
        "module_kind": "route",
        "module_name": "prefs_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_prefs_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "User preferences API \u2014 per-user key/value store backed by a JSON file.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/prefs_routes.py",
      "id": "prefs_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "33:8"
      },
      "file": "routes/prefs_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "33:8"
      },
      "file": "routes/prefs_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "routes/prefs_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "routes/prefs_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "64:43"
      },
      "file": "routes/prefs_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "64:43"
      },
      "file": "routes/prefs_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Preset routes \u2014 /api/presets GET, /api/presets/custom POST, user templates CRUD.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/preset_routes.py",
      "id": "preset_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "UserTemplateRequest, setup_preset_routes",
        "summary": "Preset routes \u2014 /api/presets GET, /api/presets/custom POST, user templates CRUD."
      },
      "file": "routes/preset_routes.py",
      "id": "preset_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "preset_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "UserTemplateRequest, setup_preset_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Preset routes \u2014 /api/presets GET, /api/presets/custom POST, user templates CRUD.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/preset_routes.py",
      "id": "preset_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "34:10"
      },
      "file": "routes/preset_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "34:10"
      },
      "file": "routes/preset_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:2"
      },
      "file": "routes/preset_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:2"
      },
      "file": "routes/preset_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "96:37"
      },
      "file": "routes/preset_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "96:37"
      },
      "file": "routes/preset_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Research background task routes \u2014 /api/research/*.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/research_routes.py",
      "id": "research_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_research_routes",
        "summary": "Research background task routes \u2014 /api/research/*."
      },
      "file": "routes/research_routes.py",
      "id": "research_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_first_chat_model, _resolve_research_endpoint, _owned_enabled_endpoint",
        "module_kind": "route",
        "module_name": "research_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_research_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Research background task routes \u2014 /api/research/*.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/research_routes.py",
      "id": "research_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "240:23"
      },
      "file": "routes/research_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "240:23"
      },
      "file": "routes/research_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "27:1"
      },
      "file": "routes/research_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "27:1"
      },
      "file": "routes/research_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "516:121"
      },
      "file": "routes/research_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "516:121"
      },
      "file": "routes/research_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search routes \u2014 /api/search/config GET, /api/search POST.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/search_routes.py",
      "id": "search_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_search_routes",
        "summary": "Search routes \u2014 /api/search/config GET, /api/search POST."
      },
      "file": "routes/search_routes.py",
      "id": "search_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_request_values",
        "module_kind": "route",
        "module_name": "search_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_search_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search routes \u2014 /api/search/config GET, /api/search POST.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/search_routes.py",
      "id": "search_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "36:6"
      },
      "file": "routes/search_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "36:6"
      },
      "file": "routes/search_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "routes/search_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "routes/search_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "84:43"
      },
      "file": "routes/search_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "84:43"
      },
      "file": "routes/search_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/session_routes.py",
      "id": "session_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_session_routes",
        "summary": "hmmm"
      },
      "file": "routes/session_routes.py",
      "id": "session_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_sanitize_export_filename, _public_model, _content_to_text, _message_role, _message_text, _message_metadata, _reject_compact_during_active_run, _verify_session_owner, _current_user_is_admin, _reject_raw_endpoint_url_for_non_admin, _persist_session_headers, _pick_endpoint_for_sort",
        "module_kind": "route",
        "module_name": "session_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_session_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/session_routes.py",
      "id": "session_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "416:32"
      },
      "file": "routes/session_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "416:32"
      },
      "file": "routes/session_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "45:1"
      },
      "file": "routes/session_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "45:1"
      },
      "file": "routes/session_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1021:178"
      },
      "file": "routes/session_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1021:178"
      },
      "file": "routes/session_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shell routes \u2014 user-facing command execution endpoint.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/shell_routes.py",
      "id": "shell_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ShellExecRequest, setup_shell_routes",
        "summary": "Shell routes \u2014 user-facing command execution endpoint."
      },
      "file": "routes/shell_routes.py",
      "id": "shell_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_require_admin, _reject_cross_site, _ssh_base_argv, _venv_activate_prefix, _running_in_container, _docker_row_status, _pip_dist_name, _package_installed_from_probe, _package_status_note, _package_pip_update_status, _prepend_user_install_bins_to_path, _package_probe_script, _find_line_break, _create_shell, _exec_shell, _generate_pty, _pty_read, _generate_tmux, _generate_win_detached",
        "module_kind": "route",
        "module_name": "shell_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ShellExecRequest, setup_shell_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shell routes \u2014 user-facing command execution endpoint.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/shell_routes.py",
      "id": "shell_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "349:31"
      },
      "file": "routes/shell_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "349:31"
      },
      "file": "routes/shell_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "30:6"
      },
      "file": "routes/shell_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "30:6"
      },
      "file": "routes/shell_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "853:151"
      },
      "file": "routes/shell_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "853:151"
      },
      "file": "routes/shell_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Signature routes \u2014 CRUD for the user's saved visual signatures.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/signature_routes.py",
      "id": "signature_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "SignatureCreate, setup_signature_routes",
        "summary": "Signature routes \u2014 CRUD for the user's saved visual signatures."
      },
      "file": "routes/signature_routes.py",
      "id": "signature_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_normalize_signature_png, _signature_dimension, _to_dict",
        "module_kind": "route",
        "module_name": "signature_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "SignatureCreate, setup_signature_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Signature routes \u2014 CRUD for the user's saved visual signatures.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/signature_routes.py",
      "id": "signature_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "57:8"
      },
      "file": "routes/signature_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "57:8"
      },
      "file": "routes/signature_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:2"
      },
      "file": "routes/signature_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:2"
      },
      "file": "routes/signature_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "121:40"
      },
      "file": "routes/signature_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "121:40"
      },
      "file": "routes/signature_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "REST API for the Skills system.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/skills_routes.py",
      "id": "skills_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "SkillAddRequest, SkillImportUrlRequest, SkillUpdateRequest, run_scheduled_skill_audit, setup_skills_routes",
        "summary": "REST API for the Skills system."
      },
      "file": "routes/skills_routes.py",
      "id": "skills_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_skill_test_task, _eval_skill_run, _eval_skill_necessity, _should_check_retrieval_precision, _eval_skill_retrieval_precision, _run_skill_test_job, _audit_auto_publish_policy, _skill_duplicate_blocker, _audit_flag_text, _audit_generic_blocker, _audit_finalize_status, _apply_skill_md, _run_skill_test_once, _improve_skill_md, _audit_one_skill, _run_audit_all_job, _resolve_audit_models",
        "module_kind": "route",
        "module_name": "skills_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "SkillAddRequest, SkillImportUrlRequest, SkillUpdateRequest, run_scheduled_skill_audit, setup_skills_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "REST API for the Skills system.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/skills_routes.py",
      "id": "skills_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "498:53"
      },
      "file": "routes/skills_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "498:53"
      },
      "file": "routes/skills_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "52:5"
      },
      "file": "routes/skills_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "52:5"
      },
      "file": "routes/skills_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1266:206"
      },
      "file": "routes/skills_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1266:206"
      },
      "file": "routes/skills_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "STT API routes \u2014 multi-provider (local Whisper, API endpoint, browser).",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/stt_routes.py",
      "id": "stt_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_stt_routes",
        "summary": "STT API routes \u2014 multi-provider (local Whisper, API endpoint, browser)."
      },
      "file": "routes/stt_routes.py",
      "id": "stt_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "stt_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_stt_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "STT API routes \u2014 multi-provider (local Whisper, API endpoint, browser).",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/stt_routes.py",
      "id": "stt_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "15:3"
      },
      "file": "routes/stt_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "15:3"
      },
      "file": "routes/stt_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "routes/stt_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "routes/stt_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "41:37"
      },
      "file": "routes/stt_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "41:37"
      },
      "file": "routes/stt_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "CRUD routes for scheduled tasks.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/task_routes.py",
      "id": "task_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "TaskCreate, TaskUpdate, setup_task_routes",
        "summary": "CRUD routes for scheduled tasks."
      },
      "file": "routes/task_routes.py",
      "id": "task_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_maybe_cascade_calendar_event, _display_task_name, _task_to_dict, _run_to_dict, _run_research_id, _resolve_run_endpoint",
        "module_kind": "route",
        "module_name": "task_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "TaskCreate, TaskUpdate, setup_task_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "CRUD routes for scheduled tasks.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/task_routes.py",
      "id": "task_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "331:35"
      },
      "file": "routes/task_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "331:35"
      },
      "file": "routes/task_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "33:3"
      },
      "file": "routes/task_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "33:3"
      },
      "file": "routes/task_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "958:120"
      },
      "file": "routes/task_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "958:120"
      },
      "file": "routes/task_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "TTS API routes \u2014 multi-provider (local Kokoro, API endpoint, browser).",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/tts_routes.py",
      "id": "tts_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "TTSRequest, setup_tts_routes",
        "summary": "TTS API routes \u2014 multi-provider (local Kokoro, API endpoint, browser)."
      },
      "file": "routes/tts_routes.py",
      "id": "tts_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "tts_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "TTSRequest, setup_tts_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "TTS API routes \u2014 multi-provider (local Kokoro, API endpoint, browser).",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/tts_routes.py",
      "id": "tts_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "21:5"
      },
      "file": "routes/tts_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "21:5"
      },
      "file": "routes/tts_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "routes/tts_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "routes/tts_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "66:41"
      },
      "file": "routes/tts_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "66:41"
      },
      "file": "routes/tts_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/upload_routes.py",
      "id": "upload_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_upload_routes",
        "summary": "hmmm"
      },
      "file": "routes/upload_routes.py",
      "id": "upload_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "upload_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_upload_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/upload_routes.py",
      "id": "upload_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "122:13"
      },
      "file": "routes/upload_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "122:13"
      },
      "file": "routes/upload_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "17:1"
      },
      "file": "routes/upload_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "17:1"
      },
      "file": "routes/upload_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "219:61"
      },
      "file": "routes/upload_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "219:61"
      },
      "file": "routes/upload_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "vault_routes.py",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/vault_routes.py",
      "id": "vault_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "VaultConfig, VaultUnlockRequest, VaultLoginRequest, setup_vault_routes",
        "summary": "vault_routes.py"
      },
      "file": "routes/vault_routes.py",
      "id": "vault_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_find_bw, _load_config, _save_config, _run_bw, _check_bw_installed",
        "module_kind": "route",
        "module_name": "vault_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "VaultConfig, VaultUnlockRequest, VaultLoginRequest, setup_vault_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "vault_routes.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/vault_routes.py",
      "id": "vault_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "66:15"
      },
      "file": "routes/vault_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "66:15"
      },
      "file": "routes/vault_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:4"
      },
      "file": "routes/vault_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:4"
      },
      "file": "routes/vault_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "179:60"
      },
      "file": "routes/vault_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "179:60"
      },
      "file": "routes/vault_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Webhook, API Token, and sync chat routes.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/webhook_routes.py",
      "id": "webhook_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_webhook_routes",
        "summary": "Webhook, API Token, and sync chat routes."
      },
      "file": "routes/webhook_routes.py",
      "id": "webhook_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_select_api_chat_fallback_endpoint, _caller_owns_session",
        "module_kind": "route",
        "module_name": "webhook_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_webhook_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Webhook, API Token, and sync chat routes.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/webhook_routes.py",
      "id": "webhook_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "119:10"
      },
      "file": "routes/webhook_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "119:10"
      },
      "file": "routes/webhook_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "16:1"
      },
      "file": "routes/webhook_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "16:1"
      },
      "file": "routes/webhook_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "287:73"
      },
      "file": "routes/webhook_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "287:73"
      },
      "file": "routes/webhook_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Workspace API \u2014 browse server directories to pick a tool workspace folder.",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/workspace_routes.py",
      "id": "workspace_routes_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup_workspace_routes",
        "summary": "Workspace API \u2014 browse server directories to pick a tool workspace folder."
      },
      "file": "routes/workspace_routes.py",
      "id": "workspace_routes"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "route",
        "module_name": "workspace_routes",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup_workspace_routes",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Workspace API \u2014 browse server directories to pick a tool workspace folder.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "routes/workspace_routes.py",
      "id": "workspace_routes"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "12:2"
      },
      "file": "routes/workspace_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "12:2"
      },
      "file": "routes/workspace_routes.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "routes/workspace_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "routes/workspace_routes.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "32:47"
      },
      "file": "routes/workspace_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "32:47"
      },
      "file": "routes/workspace_routes.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/_lib/__init__.py",
      "id": "lib_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "hmmm"
      },
      "file": "scripts/_lib/__init__.py",
      "id": "lib"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "_lib",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/_lib/__init__.py",
      "id": "lib"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "scripts/_lib/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "scripts/_lib/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "scripts/_lib/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "scripts/_lib/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:32"
      },
      "file": "scripts/_lib/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:32"
      },
      "file": "scripts/_lib/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "scripts/_lib/cli.py \u2014 shared scaffolding for the `odysseus-*` CLIs.",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/_lib/cli.py",
      "id": "cli_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "quiet_logs, emit, fail, common_parser, run",
        "summary": "scripts/_lib/cli.py \u2014 shared scaffolding for the `odysseus-*` CLIs."
      },
      "file": "scripts/_lib/cli.py",
      "id": "cli"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "cli",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "quiet_logs, emit, fail, common_parser, run",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "scripts/_lib/cli.py \u2014 shared scaffolding for the `odysseus-*` CLIs.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/_lib/cli.py",
      "id": "cli"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "32:7"
      },
      "file": "scripts/_lib/cli.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "32:7"
      },
      "file": "scripts/_lib/cli.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:5"
      },
      "file": "scripts/_lib/cli.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:5"
      },
      "file": "scripts/_lib/cli.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "54:76"
      },
      "file": "scripts/_lib/cli.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "54:76"
      },
      "file": "scripts/_lib/cli.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "add_hwfit_models.py \u2014 bulk-add Hugging Face models to the hwfit catalog",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/add_hwfit_models.py",
      "id": "add_hwfit_models_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "main",
        "summary": "add_hwfit_models.py \u2014 bulk-add Hugging Face models to the hwfit catalog"
      },
      "file": "scripts/add_hwfit_models.py",
      "id": "add_hwfit_models"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_parse_params, _params_from_config, _fetch_config_json, _base_model_tag, _quant_from_name, _arch_from_tags, _entry_from_modelinfo",
        "module_kind": "hmmm",
        "module_name": "add_hwfit_models",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "add_hwfit_models.py \u2014 bulk-add Hugging Face models to the hwfit catalog",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/add_hwfit_models.py",
      "id": "add_hwfit_models"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "96:9"
      },
      "file": "scripts/add_hwfit_models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "96:9"
      },
      "file": "scripts/add_hwfit_models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "scripts/add_hwfit_models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "scripts/add_hwfit_models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "299:107"
      },
      "file": "scripts/add_hwfit_models.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "299:107"
      },
      "file": "scripts/add_hwfit_models.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Claim all ownerless data for a specific user.",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/claim_ownerless.py",
      "id": "claim_ownerless_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "claim_json_entries, main",
        "summary": "Claim all ownerless data for a specific user."
      },
      "file": "scripts/claim_ownerless.py",
      "id": "claim_ownerless"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "claim_ownerless",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "claim_json_entries, main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Claim all ownerless data for a specific user.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/claim_ownerless.py",
      "id": "claim_ownerless"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "31:2"
      },
      "file": "scripts/claim_ownerless.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "31:2"
      },
      "file": "scripts/claim_ownerless.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:2"
      },
      "file": "scripts/claim_ownerless.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:2"
      },
      "file": "scripts/claim_ownerless.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "64:47"
      },
      "file": "scripts/claim_ownerless.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "64:47"
      },
      "file": "scripts/claim_ownerless.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Create/remove the switchable, non-default 'Demo' EmailAccount in Odysseus.",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/demo_email/demo_account.py",
      "id": "demo_account_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "setup, teardown",
        "summary": "Create/remove the switchable, non-default 'Demo' EmailAccount in Odysseus."
      },
      "file": "scripts/demo_email/demo_account.py",
      "id": "demo_account"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "demo_account",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "setup, teardown",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Create/remove the switchable, non-default 'Demo' EmailAccount in Odysseus.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/demo_email/demo_account.py",
      "id": "demo_account"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "25:2"
      },
      "file": "scripts/demo_email/demo_account.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "25:2"
      },
      "file": "scripts/demo_email/demo_account.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:2"
      },
      "file": "scripts/demo_email/demo_account.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:2"
      },
      "file": "scripts/demo_email/demo_account.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "61:46"
      },
      "file": "scripts/demo_email/demo_account.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "61:46"
      },
      "file": "scripts/demo_email/demo_account.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Seed a throwaway, local-only mailbox with fake demo emails.",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/demo_email/seed_demo_emails.py",
      "id": "seed_demo_emails_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "build_dataset, main",
        "summary": "Seed a throwaway, local-only mailbox with fake demo emails."
      },
      "file": "scripts/demo_email/seed_demo_emails.py",
      "id": "seed_demo_emails"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_connect, _tiny_pdf, _ics, _msg, _seed_cache, _clear_cache, _ensure_mailbox, _wipe",
        "module_kind": "hmmm",
        "module_name": "seed_demo_emails",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "build_dataset, main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Seed a throwaway, local-only mailbox with fake demo emails.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/demo_email/seed_demo_emails.py",
      "id": "seed_demo_emails"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "96:11"
      },
      "file": "scripts/demo_email/seed_demo_emails.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "96:11"
      },
      "file": "scripts/demo_email/seed_demo_emails.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "scripts/demo_email/seed_demo_emails.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "scripts/demo_email/seed_demo_emails.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "300:80"
      },
      "file": "scripts/demo_email/seed_demo_emails.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "300:80"
      },
      "file": "scripts/demo_email/seed_demo_emails.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Minimal OpenAI-compatible image generation API server using diffusers.",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/diffusion_server.py",
      "id": "diffusion_server_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "lifespan, ImageRequest, load_model, list_models, generate_image, InpaintRequest, inpaint_image, HarmonizeRequest, harmonize_image, health",
        "summary": "Minimal OpenAI-compatible image generation API server using diffusers."
      },
      "file": "scripts/diffusion_server.py",
      "id": "diffusion_server"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_fix_meta_tensors, _get_inpaint_pipe, _rgb_to_lalphabeta, _lalphabeta_to_rgb, _reinhard_color_transfer, _decode_mask_b64, _legacy_whole_image_harmonize",
        "module_kind": "hmmm",
        "module_name": "diffusion_server",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "lifespan, ImageRequest, load_model, list_models, generate_image, InpaintRequest, inpaint_image, HarmonizeRequest, harmonize_image, health",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Minimal OpenAI-compatible image generation API server using diffusers.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/diffusion_server.py",
      "id": "diffusion_server"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "360:19"
      },
      "file": "scripts/diffusion_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "360:19"
      },
      "file": "scripts/diffusion_server.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "35:10"
      },
      "file": "scripts/diffusion_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "35:10"
      },
      "file": "scripts/diffusion_server.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "833:160"
      },
      "file": "scripts/diffusion_server.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "833:160"
      },
      "file": "scripts/diffusion_server.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/fix_paths.py",
      "id": "fix_paths_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "hmmm"
      },
      "file": "scripts/fix_paths.py",
      "id": "fix_paths"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "fix_paths",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/fix_paths.py",
      "id": "fix_paths"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:0"
      },
      "file": "scripts/fix_paths.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:0"
      },
      "file": "scripts/fix_paths.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "scripts/fix_paths.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "scripts/fix_paths.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "7:33"
      },
      "file": "scripts/fix_paths.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "7:33"
      },
      "file": "scripts/fix_paths.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Download HuggingFace models with clean pipe-friendly progress output.",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/hf_download.py",
      "id": "hf_download_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "PipeTqdm, main",
        "summary": "Download HuggingFace models with clean pipe-friendly progress output."
      },
      "file": "scripts/hf_download.py",
      "id": "hf_download"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_patch_tqdm",
        "module_kind": "hmmm",
        "module_name": "hf_download",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "PipeTqdm, main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Download HuggingFace models with clean pipe-friendly progress output.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/hf_download.py",
      "id": "hf_download"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "33:18"
      },
      "file": "scripts/hf_download.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "33:18"
      },
      "file": "scripts/hf_download.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:2"
      },
      "file": "scripts/hf_download.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:2"
      },
      "file": "scripts/hf_download.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "123:51"
      },
      "file": "scripts/hf_download.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "123:51"
      },
      "file": "scripts/hf_download.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "index_documents.py",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/index_documents.py",
      "id": "index_documents_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "main",
        "summary": "index_documents.py"
      },
      "file": "scripts/index_documents.py",
      "id": "index_documents"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "index_documents",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "index_documents.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/index_documents.py",
      "id": "index_documents"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "36:1"
      },
      "file": "scripts/index_documents.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "36:1"
      },
      "file": "scripts/index_documents.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:1"
      },
      "file": "scripts/index_documents.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:1"
      },
      "file": "scripts/index_documents.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "68:56"
      },
      "file": "scripts/index_documents.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "68:56"
      },
      "file": "scripts/index_documents.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "migrate_faiss_to_chroma.py",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/migrate_faiss_to_chroma.py",
      "id": "migrate_faiss_to_chroma_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "migrate_memories, migrate_rag",
        "summary": "migrate_faiss_to_chroma.py"
      },
      "file": "scripts/migrate_faiss_to_chroma.py",
      "id": "migrate_faiss_to_chroma"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_load_json, _memory_map, _rag_docstore",
        "module_kind": "hmmm",
        "module_name": "migrate_faiss_to_chroma",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "migrate_memories, migrate_rag",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "migrate_faiss_to_chroma.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/migrate_faiss_to_chroma.py",
      "id": "migrate_faiss_to_chroma"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "55:5"
      },
      "file": "scripts/migrate_faiss_to_chroma.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "55:5"
      },
      "file": "scripts/migrate_faiss_to_chroma.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "scripts/migrate_faiss_to_chroma.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "scripts/migrate_faiss_to_chroma.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "123:47"
      },
      "file": "scripts/migrate_faiss_to_chroma.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "123:47"
      },
      "file": "scripts/migrate_faiss_to_chroma.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Read-only pull request overlap audit helper.",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/pr_blocker_audit.py",
      "id": "pr_blocker_audit_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "PullRequest, ScoredPullRequest, ProgressReporter, load_json_file, fetch_live_prs, normalize_prs, missing_file_metadata_count, missing_metadata_warning, normalize_pr, classify_areas, is_docs_tooling_only, is_docs_tooling_path, title_strongly_indicates_docs_tooling, title_has_keyword, hot_files, overlap_clusters, score_prs, score_pr, direct_auth_token_signal, days_since, reference_time, parse_datetime, duplicate_candidates, words, title_keywords, locked_areas, safer_areas, build_structured_report, render_json, render_markdown, render_terminal, colorize, priority_color, hot_count_color, merge_state_color, should_use_color, should_show_progress, enable_windows_vt_mode, shorten_text, positive_int, write_output, build_parser, main",
        "summary": "Read-only pull request overlap audit helper."
      },
      "file": "scripts/pr_blocker_audit.py",
      "id": "pr_blocker_audit"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_limit_payload, _fill_missing_live_files, _fetch_live_pr_files, _run_gh_json, _extract_files, _extract_author, _safe_int, _looks_similar, _groups_from_matches, _locked_area_priority, _locked_area_why, _summarize_files, _priority_rank, _terminal_hot_rows, _terminal_duplicate_rows, _cluster_summary, _overlap_driver_summary, _risk_summary, _target_summary, _locked_rows, _hot_rows, _review_rows, _duplicate_rows, _table, _escape_cell, _format_pr_numbers",
        "module_kind": "hmmm",
        "module_name": "pr_blocker_audit",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "PullRequest, ScoredPullRequest, ProgressReporter, load_json_file, fetch_live_prs, normalize_prs, missing_file_metadata_count, missing_metadata_warning, normalize_pr, classify_areas, is_docs_tooling_only, is_docs_tooling_path, title_strongly_indicates_docs_tooling, title_has_keyword, hot_files, overlap_clusters, score_prs, score_pr, direct_auth_token_signal, days_since, reference_time, parse_datetime, duplicate_candidates, words, title_keywords, locked_areas, safer_areas, build_structured_report, render_json, render_markdown, render_terminal, colorize, priority_color, hot_count_color, merge_state_color, should_use_color, should_show_progress, enable_windows_vt_mode, shorten_text, positive_int, write_output, build_parser, main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Read-only pull request overlap audit helper.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/pr_blocker_audit.py",
      "id": "pr_blocker_audit"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "356:74"
      },
      "file": "scripts/pr_blocker_audit.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "356:74"
      },
      "file": "scripts/pr_blocker_audit.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:43"
      },
      "file": "scripts/pr_blocker_audit.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:43"
      },
      "file": "scripts/pr_blocker_audit.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "875:41"
      },
      "file": "scripts/pr_blocker_audit.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "875:41"
      },
      "file": "scripts/pr_blocker_audit.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "update_database.py",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/update_database.py",
      "id": "update_database_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "check_column_exists, add_column_sqlite, update_database",
        "summary": "update_database.py"
      },
      "file": "scripts/update_database.py",
      "id": "update_database"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "update_database",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "check_column_exists, add_column_sqlite, update_database",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "update_database.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "scripts/update_database.py",
      "id": "update_database"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "60:3"
      },
      "file": "scripts/update_database.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "60:3"
      },
      "file": "scripts/update_database.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:3"
      },
      "file": "scripts/update_database.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:3"
      },
      "file": "scripts/update_database.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "82:91"
      },
      "file": "scripts/update_database.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "82:91"
      },
      "file": "scripts/update_database.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Service layer \u2014 plug-in capabilities for the chat core.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/__init__.py",
      "id": "services_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Service layer \u2014 plug-in capabilities for the chat core."
      },
      "file": "services/__init__.py",
      "id": "services"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "services",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Service layer \u2014 plug-in capabilities for the chat core.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/__init__.py",
      "id": "services"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "services/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "services/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "21:45"
      },
      "file": "services/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "21:45"
      },
      "file": "services/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Docs service \u2014 personal document RAG with ChromaDB.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/docs/__init__.py",
      "id": "docs_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Docs service \u2014 personal document RAG with ChromaDB."
      },
      "file": "services/docs/__init__.py",
      "id": "docs"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "docs",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Docs service \u2014 personal document RAG with ChromaDB.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/docs/__init__.py",
      "id": "docs"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/docs/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/docs/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "services/docs/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "services/docs/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "10:37"
      },
      "file": "services/docs/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "10:37"
      },
      "file": "services/docs/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Docs service \u2014 personal document RAG.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/docs/service.py",
      "id": "service_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "DocChunk, IndexResult, DocsService",
        "summary": "Docs service \u2014 personal document RAG."
      },
      "file": "services/docs/service.py",
      "id": "service"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "service",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "DocChunk, IndexResult, DocsService",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Docs service \u2014 personal document RAG.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/docs/service.py",
      "id": "service"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "19:9"
      },
      "file": "services/docs/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "19:9"
      },
      "file": "services/docs/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:3"
      },
      "file": "services/docs/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:3"
      },
      "file": "services/docs/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "42:61"
      },
      "file": "services/docs/service.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "42:61"
      },
      "file": "services/docs/service.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Face detection + embedding service (standalone worker + helpers).",
        "user_data_boundary": "hmmm"
      },
      "file": "services/faces/__init__.py",
      "id": "faces_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Face detection + embedding service (standalone worker + helpers)."
      },
      "file": "services/faces/__init__.py",
      "id": "faces"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "faces",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Face detection + embedding service (standalone worker + helpers).",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/faces/__init__.py",
      "id": "faces"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/faces/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/faces/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "services/faces/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "services/faces/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:33"
      },
      "file": "services/faces/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:33"
      },
      "file": "services/faces/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/__init__.py",
      "id": "hwfit_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "hmmm"
      },
      "file": "services/hwfit/__init__.py",
      "id": "hwfit"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "hwfit",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/__init__.py",
      "id": "hwfit"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/hwfit/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/hwfit/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "services/hwfit/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "services/hwfit/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:32"
      },
      "file": "services/hwfit/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "0:32"
      },
      "file": "services/hwfit/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/fit.py",
      "id": "fit_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "analyze_model, rank_models",
        "summary": "hmmm"
      },
      "file": "services/hwfit/fit.py",
      "id": "fit"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_lookup_bandwidth, _estimate_speed, _architecture_bonus, _quality_score, _speed_score, _fit_score, _context_score, _try_quant_at, _quant_bits, _native_quant, _version_key",
        "module_kind": "service",
        "module_name": "fit",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "analyze_model, rank_models",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/fit.py",
      "id": "fit"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "104:13"
      },
      "file": "services/hwfit/fit.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "104:13"
      },
      "file": "services/hwfit/fit.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "services/hwfit/fit.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "services/hwfit/fit.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "453:181"
      },
      "file": "services/hwfit/fit.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "453:181"
      },
      "file": "services/hwfit/fit.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/hardware.py",
      "id": "hardware_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "classify_amd_gfx, detect_system",
        "summary": "hmmm"
      },
      "file": "services/hwfit/hardware.py",
      "id": "hardware"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_run, _group_gpus, _detect_nvidia, _detect_amd, _detect_apple_silicon, _read_file, _parse_meminfo, _get_ram_gb, _get_available_ram_gb, _get_cpu_name, _get_cpu_count, _powershell_exe, _detect_windows",
        "module_kind": "service",
        "module_name": "hardware",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "classify_amd_gfx, detect_system",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/hardware.py",
      "id": "hardware"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "125:18"
      },
      "file": "services/hwfit/hardware.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "125:18"
      },
      "file": "services/hwfit/hardware.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:2"
      },
      "file": "services/hwfit/hardware.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:2"
      },
      "file": "services/hwfit/hardware.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "441:216"
      },
      "file": "services/hwfit/hardware.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "441:216"
      },
      "file": "services/hwfit/hardware.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Image generation model registry and VRAM fitting for Cookbook.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/image_models.py",
      "id": "image_models_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "get_image_models, rank_image_models",
        "summary": "Image generation model registry and VRAM fitting for Cookbook."
      },
      "file": "services/hwfit/image_models.py",
      "id": "image_models"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "image_models",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "get_image_models, rank_image_models",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Image generation model registry and VRAM fitting for Cookbook.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/image_models.py",
      "id": "image_models"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "14:2"
      },
      "file": "services/hwfit/image_models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "14:2"
      },
      "file": "services/hwfit/image_models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:2"
      },
      "file": "services/hwfit/image_models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:2"
      },
      "file": "services/hwfit/image_models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "341:53"
      },
      "file": "services/hwfit/image_models.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "341:53"
      },
      "file": "services/hwfit/image_models.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/models.py",
      "id": "models_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "infer_quantization_from_name, is_prequantized, params_b, estimate_memory_gb, best_quant_for_budget, infer_use_case, get_models, model_catalog_path",
        "summary": "hmmm"
      },
      "file": "services/hwfit/models.py",
      "id": "models"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_normalize_model_entry, _active_params_b",
        "module_kind": "service",
        "module_name": "models",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "infer_quantization_from_name, is_prequantized, params_b, estimate_memory_gb, best_quant_for_budget, infer_use_case, get_models, model_catalog_path",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/models.py",
      "id": "models"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "45:10"
      },
      "file": "services/hwfit/models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "45:10"
      },
      "file": "services/hwfit/models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:8"
      },
      "file": "services/hwfit/models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:8"
      },
      "file": "services/hwfit/models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "203:65"
      },
      "file": "services/hwfit/models.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "203:65"
      },
      "file": "services/hwfit/models.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compute intelligent llama.cpp serve profiles from detected hardware.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/profiles.py",
      "id": "profiles_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "compute_serve_profiles",
        "summary": "Compute intelligent llama.cpp serve profiles from detected hardware."
      },
      "file": "services/hwfit/profiles.py",
      "id": "profiles"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_weights_gb, _kv_gb, _n_layers, _cpu_moe_for_budget",
        "module_kind": "service",
        "module_name": "profiles",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "compute_serve_profiles",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compute intelligent llama.cpp serve profiles from detected hardware.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/hwfit/profiles.py",
      "id": "profiles"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "38:6"
      },
      "file": "services/hwfit/profiles.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "38:6"
      },
      "file": "services/hwfit/profiles.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:1"
      },
      "file": "services/hwfit/profiles.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:1"
      },
      "file": "services/hwfit/profiles.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "125:106"
      },
      "file": "services/hwfit/profiles.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "125:106"
      },
      "file": "services/hwfit/profiles.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Memory service \u2014 persistent memory storage and retrieval.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/__init__.py",
      "id": "memory_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Memory service \u2014 persistent memory storage and retrieval."
      },
      "file": "services/memory/__init__.py",
      "id": "memory"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "memory",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Memory service \u2014 persistent memory storage and retrieval.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/__init__.py",
      "id": "memory"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/memory/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/memory/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "services/memory/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "services/memory/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "10:34"
      },
      "file": "services/memory/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "10:34"
      },
      "file": "services/memory/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility import for the canonical memory manager.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/memory.py",
      "id": "memory_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Compatibility import for the canonical memory manager."
      },
      "file": "services/memory/memory.py",
      "id": "memory"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "memory",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility import for the canonical memory manager.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/memory.py",
      "id": "memory"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/memory/memory.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/memory/memory.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/memory/memory.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/memory/memory.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:37"
      },
      "file": "services/memory/memory.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:37"
      },
      "file": "services/memory/memory.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "memory_extractor.py",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/memory_extractor.py",
      "id": "memory_extractor_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "extract_and_store, audit_memories",
        "summary": "memory_extractor.py"
      },
      "file": "services/memory/memory_extractor.py",
      "id": "memory_extractor"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_tidy_state_path, _fingerprint_entries, _memory_dicts, _load_tidy_state, _save_tidy_state, _message_text, _message_role, _clean_memory_value, _fallback_memory_candidates, _is_text_duplicate",
        "module_kind": "service",
        "module_name": "memory_extractor",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "extract_and_store, audit_memories",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "memory_extractor.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/memory_extractor.py",
      "id": "memory_extractor"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "154:13"
      },
      "file": "services/memory/memory_extractor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "154:13"
      },
      "file": "services/memory/memory_extractor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "services/memory/memory_extractor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "services/memory/memory_extractor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "407:123"
      },
      "file": "services/memory/memory_extractor.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "407:123"
      },
      "file": "services/memory/memory_extractor.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility import for the canonical memory vector store.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/memory_vector.py",
      "id": "memory_vector_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Compatibility import for the canonical memory vector store."
      },
      "file": "services/memory/memory_vector.py",
      "id": "memory_vector"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "memory_vector",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility import for the canonical memory vector store.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/memory_vector.py",
      "id": "memory_vector"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/memory/memory_vector.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/memory/memory_vector.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/memory/memory_vector.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/memory/memory_vector.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:33"
      },
      "file": "services/memory/memory_vector.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:33"
      },
      "file": "services/memory/memory_vector.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Memory service \u2014 persistent memory storage and retrieval.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/service.py",
      "id": "service_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "Memory, MemorySearchResult, MemoryService",
        "summary": "Memory service \u2014 persistent memory storage and retrieval."
      },
      "file": "services/memory/service.py",
      "id": "service"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "service",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "Memory, MemorySearchResult, MemoryService",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Memory service \u2014 persistent memory storage and retrieval.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/service.py",
      "id": "service"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "31:11"
      },
      "file": "services/memory/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "31:11"
      },
      "file": "services/memory/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:3"
      },
      "file": "services/memory/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:3"
      },
      "file": "services/memory/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "74:61"
      },
      "file": "services/memory/service.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "74:61"
      },
      "file": "services/memory/service.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "skill_extractor.py",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/skill_extractor.py",
      "id": "skill_extractor_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "maybe_extract_skill",
        "summary": "skill_extractor.py"
      },
      "file": "services/memory/skill_extractor.py",
      "id": "skill_extractor"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_skill_dicts, _has_duplicate_title",
        "module_kind": "service",
        "module_name": "skill_extractor",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "maybe_extract_skill",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "skill_extractor.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/skill_extractor.py",
      "id": "skill_extractor"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "61:3"
      },
      "file": "services/memory/skill_extractor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "61:3"
      },
      "file": "services/memory/skill_extractor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "services/memory/skill_extractor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "services/memory/skill_extractor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "180:63"
      },
      "file": "services/memory/skill_extractor.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "180:63"
      },
      "file": "services/memory/skill_extractor.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "SKILL.md parser & writer.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/skill_format.py",
      "id": "skill_format_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "slugify, parse_frontmatter, emit_frontmatter, parse_body, emit_body, Skill",
        "summary": "SKILL.md parser & writer."
      },
      "file": "services/memory/skill_format.py",
      "id": "skill_format"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_parse_scalar, _split_top_level, _emit_scalar, _as_list, _as_float, _parse_list_lines, _now_iso",
        "module_kind": "service",
        "module_name": "skill_format",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "slugify, parse_frontmatter, emit_frontmatter, parse_body, emit_body, Skill",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "SKILL.md parser & writer.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/skill_format.py",
      "id": "skill_format"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "116:17"
      },
      "file": "services/memory/skill_format.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "116:17"
      },
      "file": "services/memory/skill_format.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:6"
      },
      "file": "services/memory/skill_format.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:6"
      },
      "file": "services/memory/skill_format.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "311:107"
      },
      "file": "services/memory/skill_format.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "311:107"
      },
      "file": "services/memory/skill_format.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Import SKILL.md bundles from public GitHub (or skills.sh \u2192 GitHub) URLs.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/skill_importer.py",
      "id": "skill_importer_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ResolvedSource, SkillImportError, parse_skill_source, fetch_skill_bundle, pick_skill_md, default_category_from_source",
        "summary": "Import SKILL.md bundles from public GitHub (or skills.sh \u2192 GitHub) URLs."
      },
      "file": "services/memory/skill_importer.py",
      "id": "skill_importer"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_github_host, _assert_github_url, _safe_relpath, _is_text_file, _raw_url, _api_contents_url, _github_response_error, _fetch_bytes, _fetch_text, _list_github_dir",
        "module_kind": "service",
        "module_name": "skill_importer",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ResolvedSource, SkillImportError, parse_skill_source, fetch_skill_bundle, pick_skill_md, default_category_from_source",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Import SKILL.md bundles from public GitHub (or skills.sh \u2192 GitHub) URLs.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/skill_importer.py",
      "id": "skill_importer"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "109:16"
      },
      "file": "services/memory/skill_importer.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "109:16"
      },
      "file": "services/memory/skill_importer.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:6"
      },
      "file": "services/memory/skill_importer.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:6"
      },
      "file": "services/memory/skill_importer.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "228:40"
      },
      "file": "services/memory/skill_importer.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "228:40"
      },
      "file": "services/memory/skill_importer.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Skills storage layer.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/skills.py",
      "id": "skills_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "SkillsManager",
        "summary": "Skills storage layer."
      },
      "file": "services/memory/skills.py",
      "id": "skills"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_tokenize, _jaccard, _to_float",
        "module_kind": "service",
        "module_name": "skills",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "SkillsManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Skills storage layer.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/memory/skills.py",
      "id": "skills"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "199:28"
      },
      "file": "services/memory/skills.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "199:28"
      },
      "file": "services/memory/skills.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "services/memory/skills.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "services/memory/skills.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "504:172"
      },
      "file": "services/memory/skills.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "504:172"
      },
      "file": "services/memory/skills.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Research service \u2014 deep research with LLM-in-the-loop.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/research/__init__.py",
      "id": "research_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Research service \u2014 deep research with LLM-in-the-loop."
      },
      "file": "services/research/__init__.py",
      "id": "research"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "research",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Research service \u2014 deep research with LLM-in-the-loop.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/research/__init__.py",
      "id": "research"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/research/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/research/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:1"
      },
      "file": "services/research/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:1"
      },
      "file": "services/research/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "8:34"
      },
      "file": "services/research/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "8:34"
      },
      "file": "services/research/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Handler for research service integration with expandable UI support.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/research/research_handler.py",
      "id": "research_handler_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ResearchHandler",
        "summary": "Handler for research service integration with expandable UI support."
      },
      "file": "services/research/research_handler.py",
      "id": "research_handler"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "research_handler",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ResearchHandler",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Handler for research service integration with expandable UI support.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/research/research_handler.py",
      "id": "research_handler"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "99:17"
      },
      "file": "services/research/research_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "99:17"
      },
      "file": "services/research/research_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "services/research/research_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "services/research/research_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "341:91"
      },
      "file": "services/research/research_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "341:91"
      },
      "file": "services/research/research_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Research service \u2014 deep research with LLM-in-the-loop.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/research/service.py",
      "id": "service_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ResearchSource, ResearchResult, ResearchService",
        "summary": "Research service \u2014 deep research with LLM-in-the-loop."
      },
      "file": "services/research/service.py",
      "id": "service"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "service",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ResearchSource, ResearchResult, ResearchService",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Research service \u2014 deep research with LLM-in-the-loop.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/research/service.py",
      "id": "service"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "38:9"
      },
      "file": "services/research/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "38:9"
      },
      "file": "services/research/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:3"
      },
      "file": "services/research/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:3"
      },
      "file": "services/research/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "107:69"
      },
      "file": "services/research/service.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "107:69"
      },
      "file": "services/research/service.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search service \u2014 web search with SearXNG.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/__init__.py",
      "id": "search_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Search service \u2014 web search with SearXNG."
      },
      "file": "services/search/__init__.py",
      "id": "search"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "search",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search service \u2014 web search with SearXNG.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/__init__.py",
      "id": "search"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/search/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/search/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "services/search/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "services/search/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "30:35"
      },
      "file": "services/search/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "30:35"
      },
      "file": "services/search/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search analytics, metrics tracking, and exception hierarchy.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/analytics.py",
      "id": "analytics_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "SearchEngineError, NetworkError, ParseError, RateLimitError, get_search_stats",
        "summary": "Search analytics, metrics tracking, and exception hierarchy."
      },
      "file": "services/search/analytics.py",
      "id": "analytics"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_default_analytics, _load_analytics, _save_analytics, _record_query",
        "module_kind": "service",
        "module_name": "analytics",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "SearchEngineError, NetworkError, ParseError, RateLimitError, get_search_stats",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search analytics, metrics tracking, and exception hierarchy.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/analytics.py",
      "id": "analytics"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "32:9"
      },
      "file": "services/search/analytics.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "32:9"
      },
      "file": "services/search/analytics.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:5"
      },
      "file": "services/search/analytics.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:5"
      },
      "file": "services/search/analytics.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "92:52"
      },
      "file": "services/search/analytics.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "92:52"
      },
      "file": "services/search/analytics.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search and content caching with LRU eviction.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/cache.py",
      "id": "cache_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "generate_cache_key, cleanup_cache",
        "summary": "Search and content caching with LRU eviction."
      },
      "file": "services/search/cache.py",
      "id": "cache"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "cache",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "generate_cache_key, cleanup_cache",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search and content caching with LRU eviction.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/cache.py",
      "id": "cache"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "16:2"
      },
      "file": "services/search/cache.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "16:2"
      },
      "file": "services/search/cache.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:2"
      },
      "file": "services/search/cache.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:2"
      },
      "file": "services/search/cache.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "37:39"
      },
      "file": "services/search/cache.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "37:39"
      },
      "file": "services/search/cache.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Webpage content fetching with caching, PDF extraction, and summarization helpers.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/content.py",
      "id": "content_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "fetch_webpage_content, extract_key_points, get_tldr, extract_quotes, extract_statistics",
        "summary": "Webpage content fetching with caching, PDF extraction, and summarization helpers."
      },
      "file": "services/search/content.py",
      "id": "content"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_is_private_address, _resolve_hostname_ips, _public_http_url, _get_public_url, _extract_meta, _extract_og_image, _extract_lists, _extract_tables, _extract_code_blocks, _detect_js_frameworks, _empty_result, _cache_result",
        "module_kind": "service",
        "module_name": "content",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "fetch_webpage_content, extract_key_points, get_tldr, extract_quotes, extract_statistics",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Webpage content fetching with caching, PDF extraction, and summarization helpers.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/content.py",
      "id": "content"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "127:17"
      },
      "file": "services/search/content.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "127:17"
      },
      "file": "services/search/content.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "16:5"
      },
      "file": "services/search/content.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "16:5"
      },
      "file": "services/search/content.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "321:72"
      },
      "file": "services/search/content.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "321:72"
      },
      "file": "services/search/content.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Core search orchestrators: searxng_search_results, comprehensive_web_search, config, cache invalidation.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/core.py",
      "id": "core_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "get_search_config, update_search_config, searxng_search_results, invalidate_search_cache, comprehensive_web_search",
        "summary": "Core search orchestrators: searxng_search_results, comprehensive_web_search, config, cache invalidation."
      },
      "file": "services/search/core.py",
      "id": "core"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_is_secret_key, _call_provider, _build_provider_chain",
        "module_kind": "service",
        "module_name": "core",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "get_search_config, update_search_config, searxng_search_results, invalidate_search_cache, comprehensive_web_search",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Core search orchestrators: searxng_search_results, comprehensive_web_search, config, cache invalidation.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/core.py",
      "id": "core"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "159:9"
      },
      "file": "services/search/core.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "159:9"
      },
      "file": "services/search/core.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:5"
      },
      "file": "services/search/core.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:5"
      },
      "file": "services/search/core.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "362:86"
      },
      "file": "services/search/core.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "362:86"
      },
      "file": "services/search/core.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search provider implementations: SearXNG, Brave, DuckDuckGo, Google PSE, Tavily, Serper.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/providers.py",
      "id": "providers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "searxng_search_api, searxng_search, brave_search, duckduckgo_search, google_pse_search, tavily_search, serper_search",
        "summary": "Search provider implementations: SearXNG, Brave, DuckDuckGo, Google PSE, Tavily, Serper."
      },
      "file": "services/search/providers.py",
      "id": "providers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_get_search_settings, _get_search_instance, _get_provider_key, _get_result_count, _get_safesearch_level, _safesearch_for, _brave_search_impl, _is_duckduckgo_host, _resolve_ddg_redirect",
        "module_kind": "service",
        "module_name": "providers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "searxng_search_api, searxng_search, brave_search, duckduckgo_search, google_pse_search, tavily_search, serper_search",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search provider implementations: SearXNG, Brave, DuckDuckGo, Google PSE, Tavily, Serper.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/providers.py",
      "id": "providers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "151:17"
      },
      "file": "services/search/providers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "151:17"
      },
      "file": "services/search/providers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:7"
      },
      "file": "services/search/providers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:7"
      },
      "file": "services/search/providers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "503:87"
      },
      "file": "services/search/providers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "503:87"
      },
      "file": "services/search/providers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Query enhancement, entity extraction, and cache duration helpers.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/query.py",
      "id": "query_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "enhance_query, build_enhanced_query",
        "summary": "Query enhancement, entity extraction, and cache duration helpers."
      },
      "file": "services/search/query.py",
      "id": "query"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_detect_question_type, _extract_entities, _split_multi_part, _extract_site_filter, _boost_entities_in_query, _is_news_query, _cache_duration_for_query",
        "module_kind": "service",
        "module_name": "query",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "enhance_query, build_enhanced_query",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Query enhancement, entity extraction, and cache duration helpers.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/query.py",
      "id": "query"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "49:9"
      },
      "file": "services/search/query.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "49:9"
      },
      "file": "services/search/query.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "services/search/query.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "services/search/query.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "100:51"
      },
      "file": "services/search/query.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "100:51"
      },
      "file": "services/search/query.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search result ranking based on relevance, source quality, and recency.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/ranking.py",
      "id": "ranking_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "recency_score, rank_search_results",
        "summary": "Search result ranking based on relevance, source quality, and recency."
      },
      "file": "services/search/ranking.py",
      "id": "ranking"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_utcnow_naive, _domain, _has_word",
        "module_kind": "service",
        "module_name": "ranking",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "recency_score, rank_search_results",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search result ranking based on relevance, source quality, and recency.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/ranking.py",
      "id": "ranking"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "39:9"
      },
      "file": "services/search/ranking.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "39:9"
      },
      "file": "services/search/ranking.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:2"
      },
      "file": "services/search/ranking.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:2"
      },
      "file": "services/search/ranking.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "118:54"
      },
      "file": "services/search/ranking.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "118:54"
      },
      "file": "services/search/ranking.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search service \u2014 clean interface for web search.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/service.py",
      "id": "service_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "SearchResult, SearchResponse, SearchService",
        "summary": "Search service \u2014 clean interface for web search."
      },
      "file": "services/search/service.py",
      "id": "service"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "service",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "SearchResult, SearchResponse, SearchService",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search service \u2014 clean interface for web search.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/search/service.py",
      "id": "service"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "14:7"
      },
      "file": "services/search/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "14:7"
      },
      "file": "services/search/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:3"
      },
      "file": "services/search/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:3"
      },
      "file": "services/search/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "56:60"
      },
      "file": "services/search/service.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "56:60"
      },
      "file": "services/search/service.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shell service \u2014 safe command execution.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/shell/__init__.py",
      "id": "shell_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Shell service \u2014 safe command execution."
      },
      "file": "services/shell/__init__.py",
      "id": "shell"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "shell",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shell service \u2014 safe command execution.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/shell/__init__.py",
      "id": "shell"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/shell/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/shell/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/shell/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/shell/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:34"
      },
      "file": "services/shell/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:34"
      },
      "file": "services/shell/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shell service \u2014 safe command execution.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/shell/service.py",
      "id": "service_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ShellResult, ShellService",
        "summary": "Shell service \u2014 safe command execution."
      },
      "file": "services/shell/service.py",
      "id": "service"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "service",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ShellResult, ShellService",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shell service \u2014 safe command execution.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/shell/service.py",
      "id": "service"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "32:5"
      },
      "file": "services/shell/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "32:5"
      },
      "file": "services/shell/service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "services/shell/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "services/shell/service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "116:57"
      },
      "file": "services/shell/service.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "116:57"
      },
      "file": "services/shell/service.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/stt/__init__.py",
      "id": "stt_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "hmmm"
      },
      "file": "services/stt/__init__.py",
      "id": "stt"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "stt",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/stt/__init__.py",
      "id": "stt"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/stt/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/stt/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/stt/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/stt/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:32"
      },
      "file": "services/stt/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "2:32"
      },
      "file": "services/stt/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Multi-provider Speech-to-Text service \u2014 dispatches to local Whisper, OpenAI-compatible API, or browser.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/stt/stt_service.py",
      "id": "stt_service_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "STTService, get_stt_service",
        "summary": "Multi-provider Speech-to-Text service \u2014 dispatches to local Whisper, OpenAI-compatible API, or browser."
      },
      "file": "services/stt/stt_service.py",
      "id": "stt_service"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "stt_service",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "STTService, get_stt_service",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Multi-provider Speech-to-Text service \u2014 dispatches to local Whisper, OpenAI-compatible API, or browser.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/stt/stt_service.py",
      "id": "stt_service"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "47:10"
      },
      "file": "services/stt/stt_service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "47:10"
      },
      "file": "services/stt/stt_service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "services/stt/stt_service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "services/stt/stt_service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "151:57"
      },
      "file": "services/stt/stt_service.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "151:57"
      },
      "file": "services/stt/stt_service.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "TTS service \u2014 text-to-speech.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/tts/__init__.py",
      "id": "tts_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "TTS service \u2014 text-to-speech."
      },
      "file": "services/tts/__init__.py",
      "id": "tts"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "tts",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "TTS service \u2014 text-to-speech.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/tts/__init__.py",
      "id": "tts"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/tts/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/tts/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/tts/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/tts/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "5:34"
      },
      "file": "services/tts/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "5:34"
      },
      "file": "services/tts/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Multi-provider TTS service \u2014 dispatches to local Kokoro, OpenAI-compatible API, or browser.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/tts/tts_service.py",
      "id": "tts_service_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "TTSService, get_tts_service",
        "summary": "Multi-provider TTS service \u2014 dispatches to local Kokoro, OpenAI-compatible API, or browser."
      },
      "file": "services/tts/tts_service.py",
      "id": "tts_service"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_safe_speed, _KokoroPipeline",
        "module_kind": "service",
        "module_name": "tts_service",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "TTSService, get_tts_service",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Multi-provider TTS service \u2014 dispatches to local Kokoro, OpenAI-compatible API, or browser.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/tts/tts_service.py",
      "id": "tts_service"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "77:20"
      },
      "file": "services/tts/tts_service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "77:20"
      },
      "file": "services/tts/tts_service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "14:2"
      },
      "file": "services/tts/tts_service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "14:2"
      },
      "file": "services/tts/tts_service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "220:54"
      },
      "file": "services/tts/tts_service.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "220:54"
      },
      "file": "services/tts/tts_service.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "YouTube service \u2014 transcript extraction.",
        "user_data_boundary": "hmmm"
      },
      "file": "services/youtube/__init__.py",
      "id": "youtube_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "YouTube service \u2014 transcript extraction."
      },
      "file": "services/youtube/__init__.py",
      "id": "youtube"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "service",
        "module_name": "youtube",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "YouTube service \u2014 transcript extraction.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/youtube/__init__.py",
      "id": "youtube"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/youtube/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "services/youtube/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/youtube/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "services/youtube/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "18:34"
      },
      "file": "services/youtube/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "18:34"
      },
      "file": "services/youtube/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "YouTube handling \u2014 transcript extraction, comment fetching (yt-dlp),",
        "user_data_boundary": "hmmm"
      },
      "file": "services/youtube/youtube_handler.py",
      "id": "youtube_handler_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "init_youtube, is_youtube_url, extract_youtube_id, extract_transcript_async, format_transcript_for_context, fetch_youtube_comments, format_comments_for_context",
        "summary": "YouTube handling \u2014 transcript extraction, comment fetching (yt-dlp),"
      },
      "file": "services/youtube/youtube_handler.py",
      "id": "youtube_handler"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_find_ytdlp",
        "module_kind": "service",
        "module_name": "youtube_handler",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "init_youtube, is_youtube_url, extract_youtube_id, extract_transcript_async, format_transcript_for_context, fetch_youtube_comments, format_comments_for_context",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "YouTube handling \u2014 transcript extraction, comment fetching (yt-dlp),",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "services/youtube/youtube_handler.py",
      "id": "youtube_handler"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "55:8"
      },
      "file": "services/youtube/youtube_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "55:8"
      },
      "file": "services/youtube/youtube_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:7"
      },
      "file": "services/youtube/youtube_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:7"
      },
      "file": "services/youtube/youtube_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "195:63"
      },
      "file": "services/youtube/youtube_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "195:63"
      },
      "file": "services/youtube/youtube_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Odysseus \u2014 first-time setup script.",
        "user_data_boundary": "hmmm"
      },
      "file": "setup.py",
      "id": "setup_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "create_dirs, init_database, create_default_admin, create_env, check_deps, main",
        "summary": "Odysseus \u2014 first-time setup script."
      },
      "file": "setup.py",
      "id": "setup"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_prompt_admin_credentials",
        "module_kind": "hmmm",
        "module_name": "setup",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "create_dirs, init_database, create_default_admin, create_env, check_deps, main",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Odysseus \u2014 first-time setup script.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "setup.py",
      "id": "setup"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "94:7"
      },
      "file": "setup.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "94:7"
      },
      "file": "setup.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:6"
      },
      "file": "setup.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:6"
      },
      "file": "setup.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "164:49"
      },
      "file": "setup.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "164:49"
      },
      "file": "setup.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Lightweight routing hints for chat requests that need tools.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/action_intents.py",
      "id": "action_intents_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ToolIntent, classify_tool_intent, message_needs_tools",
        "summary": "Lightweight routing hints for chat requests that need tools."
      },
      "file": "src/action_intents.py",
      "id": "action_intents"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "action_intents",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ToolIntent, classify_tool_intent, message_needs_tools",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Lightweight routing hints for chat requests that need tools.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/action_intents.py",
      "id": "action_intents"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "33:3"
      },
      "file": "src/action_intents.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "33:3"
      },
      "file": "src/action_intents.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:3"
      },
      "file": "src/action_intents.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:3"
      },
      "file": "src/action_intents.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "93:54"
      },
      "file": "src/action_intents.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "93:54"
      },
      "file": "src/action_intents.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "agent_loop.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/agent_loop.py",
      "id": "agent_loop_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "get_builtin_overrides, build_active_plan_note, stream_agent_loop",
        "summary": "agent_loop.py"
      },
      "file": "src/agent_loop.py",
      "id": "agent_loop"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_load_mcp_disabled_map, _section_text, _assemble_prompt, _is_ollama_openai_compat_url, _endpoint_lookup_keys, _detect_admin_intent, _extract_last_user_message, _recent_context_for_retrieval, _build_system_prompt, _build_base_prompt, _resolve_tool_blocks, _append_tool_results, _compute_final_metrics, _build_actions_snapshot, _run_verifier_subagent, _empty_response_fallback",
        "module_kind": "hmmm",
        "module_name": "agent_loop",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "get_builtin_overrides, build_active_plan_note, stream_agent_loop",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "agent_loop.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/agent_loop.py",
      "id": "agent_loop"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "497:20"
      },
      "file": "src/agent_loop.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "497:20"
      },
      "file": "src/agent_loop.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "37:3"
      },
      "file": "src/agent_loop.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "37:3"
      },
      "file": "src/agent_loop.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1908:536"
      },
      "file": "src/agent_loop.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1908:536"
      },
      "file": "src/agent_loop.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Detached agent-run manager.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/agent_runs.py",
      "id": "agent_runs_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "is_active, get_status, start, subscribe, stop",
        "summary": "Detached agent-run manager."
      },
      "file": "src/agent_runs.py",
      "id": "agent_runs"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_Run, _publish, _schedule_evict, _drain",
        "module_kind": "hmmm",
        "module_name": "agent_runs",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "is_active, get_status, start, subscribe, stop",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Detached agent-run manager.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/agent_runs.py",
      "id": "agent_runs"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "48:11"
      },
      "file": "src/agent_runs.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "48:11"
      },
      "file": "src/agent_runs.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:5"
      },
      "file": "src/agent_runs.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:5"
      },
      "file": "src/agent_runs.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "131:74"
      },
      "file": "src/agent_runs.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "131:74"
      },
      "file": "src/agent_runs.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "agent_tools.py \u2014 Facade module.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/agent_tools.py",
      "id": "agent_tools_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "set_mcp_manager, get_mcp_manager",
        "summary": "agent_tools.py \u2014 Facade module."
      },
      "file": "src/agent_tools.py",
      "id": "agent_tools"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_truncate",
        "module_kind": "hmmm",
        "module_name": "agent_tools",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "set_mcp_manager, get_mcp_manager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "agent_tools.py \u2014 Facade module.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/agent_tools.py",
      "id": "agent_tools"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "6:3"
      },
      "file": "src/agent_tools.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "6:3"
      },
      "file": "src/agent_tools.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:2"
      },
      "file": "src/agent_tools.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:2"
      },
      "file": "src/agent_tools.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "82:74"
      },
      "file": "src/agent_tools.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "82:74"
      },
      "file": "src/agent_tools.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "ai_interaction.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/ai_interaction.py",
      "id": "ai_interaction_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "set_session_manager, get_session_manager, set_memory_manager, set_rag_manager, do_chat_with_model, do_ask_teacher, do_second_opinion, do_create_session, do_list_sessions, do_send_to_session, stream_ai_tool, do_pipeline, do_manage_session, do_manage_memory, do_list_models, do_manage_rag, do_ui_control, do_generate_image, dispatch_ai_tool",
        "summary": "ai_interaction.py"
      },
      "file": "src/ai_interaction.py",
      "id": "ai_interaction"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_resolve_model",
        "module_kind": "hmmm",
        "module_name": "ai_interaction",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "set_session_manager, get_session_manager, set_memory_manager, set_rag_manager, do_chat_with_model, do_ask_teacher, do_second_opinion, do_create_session, do_list_sessions, do_send_to_session, stream_ai_tool, do_pipeline, do_manage_session, do_manage_memory, do_list_models, do_manage_rag, do_ui_control, do_generate_image, dispatch_ai_tool",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "ai_interaction.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/ai_interaction.py",
      "id": "ai_interaction"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "424:21"
      },
      "file": "src/ai_interaction.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "424:21"
      },
      "file": "src/ai_interaction.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "40:19"
      },
      "file": "src/ai_interaction.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "40:19"
      },
      "file": "src/ai_interaction.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1344:256"
      },
      "file": "src/ai_interaction.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1344:256"
      },
      "file": "src/ai_interaction.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/api_key_manager.py",
      "id": "api_key_manager_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "APIKeyManager",
        "summary": "hmmm"
      },
      "file": "src/api_key_manager.py",
      "id": "api_key_manager"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "api_key_manager",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "APIKeyManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/api_key_manager.py",
      "id": "api_key_manager"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "30:8"
      },
      "file": "src/api_key_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "30:8"
      },
      "file": "src/api_key_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/api_key_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/api_key_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "57:49"
      },
      "file": "src/api_key_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "57:49"
      },
      "file": "src/api_key_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/app_helpers.py",
      "id": "app_helpers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "read_if_exists, file_to_data_url, abs_join, inside_base_dir",
        "summary": "hmmm"
      },
      "file": "src/app_helpers.py",
      "id": "app_helpers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "app_helpers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "read_if_exists, file_to_data_url, abs_join, inside_base_dir",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/app_helpers.py",
      "id": "app_helpers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "9:4"
      },
      "file": "src/app_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "9:4"
      },
      "file": "src/app_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:4"
      },
      "file": "src/app_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:4"
      },
      "file": "src/app_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "23:37"
      },
      "file": "src/app_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "23:37"
      },
      "file": "src/app_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Initialize all application components and dependencies.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/app_initializer.py",
      "id": "app_initializer_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "create_directories, initialize_managers",
        "summary": "Initialize all application components and dependencies."
      },
      "file": "src/app_initializer.py",
      "id": "app_initializer"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "app_initializer",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "create_directories, initialize_managers",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Initialize all application components and dependencies.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/app_initializer.py",
      "id": "app_initializer"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "29:2"
      },
      "file": "src/app_initializer.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "29:2"
      },
      "file": "src/app_initializer.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "19:2"
      },
      "file": "src/app_initializer.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "19:2"
      },
      "file": "src/app_initializer.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "88:51"
      },
      "file": "src/app_initializer.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "88:51"
      },
      "file": "src/app_initializer.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "assistant_log.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/assistant_log.py",
      "id": "assistant_log_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "set_session_manager, log_to_assistant",
        "summary": "assistant_log.py"
      },
      "file": "src/assistant_log.py",
      "id": "assistant_log"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "assistant_log",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "set_session_manager, log_to_assistant",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "assistant_log.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/assistant_log.py",
      "id": "assistant_log"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:2"
      },
      "file": "src/assistant_log.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:2"
      },
      "file": "src/assistant_log.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:2"
      },
      "file": "src/assistant_log.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:2"
      },
      "file": "src/assistant_log.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "21:48"
      },
      "file": "src/assistant_log.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "21:48"
      },
      "file": "src/assistant_log.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared auth helpers used by all route files.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/auth_helpers.py",
      "id": "auth_helpers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "get_current_user, effective_user, require_user, require_privilege, owner_filter",
        "summary": "Shared auth helpers used by all route files."
      },
      "file": "src/auth_helpers.py",
      "id": "auth_helpers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_auth_disabled",
        "module_kind": "hmmm",
        "module_name": "auth_helpers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "get_current_user, effective_user, require_user, require_privilege, owner_filter",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared auth helpers used by all route files.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/auth_helpers.py",
      "id": "auth_helpers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "21:6"
      },
      "file": "src/auth_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "21:6"
      },
      "file": "src/auth_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:5"
      },
      "file": "src/auth_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:5"
      },
      "file": "src/auth_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "52:89"
      },
      "file": "src/auth_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "52:89"
      },
      "file": "src/auth_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Background job execution for the agent's `bash` tool.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/bg_jobs.py",
      "id": "bg_jobs_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "launch, refresh, pending_followups, mark_followed_up, get, list_for_session, result_text",
        "summary": "Background job execution for the agent's `bash` tool."
      },
      "file": "src/bg_jobs.py",
      "id": "bg_jobs"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_load, _save, _pid_alive, _read_output, _prune, _kill",
        "module_kind": "hmmm",
        "module_name": "bg_jobs",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "launch, refresh, pending_followups, mark_followed_up, get, list_for_session, result_text",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Background job execution for the agent's `bash` tool.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/bg_jobs.py",
      "id": "bg_jobs"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "59:13"
      },
      "file": "src/bg_jobs.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "59:13"
      },
      "file": "src/bg_jobs.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:7"
      },
      "file": "src/bg_jobs.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:7"
      },
      "file": "src/bg_jobs.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "178:90"
      },
      "file": "src/bg_jobs.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "178:90"
      },
      "file": "src/bg_jobs.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Always-on monitor that auto-continues the agent when a background job",
        "user_data_boundary": "hmmm"
      },
      "file": "src/bg_monitor.py",
      "id": "bg_monitor_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "start_bg_monitor",
        "summary": "Always-on monitor that auto-continues the agent when a background job"
      },
      "file": "src/bg_monitor.py",
      "id": "bg_monitor"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_drain_agent, _run_followup, _loop",
        "module_kind": "hmmm",
        "module_name": "bg_monitor",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "start_bg_monitor",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Always-on monitor that auto-continues the agent when a background job",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/bg_monitor.py",
      "id": "bg_monitor"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "39:4"
      },
      "file": "src/bg_monitor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "39:4"
      },
      "file": "src/bg_monitor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:1"
      },
      "file": "src/bg_monitor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:1"
      },
      "file": "src/bg_monitor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "106:62"
      },
      "file": "src/bg_monitor.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "106:62"
      },
      "file": "src/bg_monitor.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "builtin_actions.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/builtin_actions.py",
      "id": "builtin_actions_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "TaskNoop, TaskDeferred, action_tidy_sessions, action_tidy_documents, action_consolidate_memory, action_ssh_command, action_run_script, action_run_local, action_tidy_research, action_tidy_calendar, action_summarize_emails, action_draft_email_replies, action_classify_events, action_ping_events, action_extract_email_events, action_learn_sender_signatures, action_daily_brief, action_test_skills, action_audit_skills, action_ping_notes, action_check_email_urgency, action_cookbook_serve",
        "summary": "builtin_actions.py"
      },
      "file": "src/builtin_actions.py",
      "id": "builtin_actions"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_run_subprocess, _result_has_work, _classify_event_heuristic",
        "module_kind": "hmmm",
        "module_name": "builtin_actions",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "TaskNoop, TaskDeferred, action_tidy_sessions, action_tidy_documents, action_consolidate_memory, action_ssh_command, action_run_script, action_run_local, action_tidy_research, action_tidy_calendar, action_summarize_emails, action_draft_email_replies, action_classify_events, action_ping_events, action_extract_email_events, action_learn_sender_signatures, action_daily_brief, action_test_skills, action_audit_skills, action_ping_notes, action_check_email_urgency, action_cookbook_serve",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "builtin_actions.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/builtin_actions.py",
      "id": "builtin_actions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "679:27"
      },
      "file": "src/builtin_actions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "679:27"
      },
      "file": "src/builtin_actions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "94:22"
      },
      "file": "src/builtin_actions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "94:22"
      },
      "file": "src/builtin_actions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1779:309"
      },
      "file": "src/builtin_actions.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1779:309"
      },
      "file": "src/builtin_actions.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "builtin_mcp.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/builtin_mcp.py",
      "id": "builtin_mcp_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "register_builtin_servers",
        "summary": "builtin_mcp.py"
      },
      "file": "src/builtin_mcp.py",
      "id": "builtin_mcp"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_find_npx, _npx_package_from_args, _is_npx_package_cached",
        "module_kind": "hmmm",
        "module_name": "builtin_mcp",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "register_builtin_servers",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "builtin_mcp.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/builtin_mcp.py",
      "id": "builtin_mcp"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "49:6"
      },
      "file": "src/builtin_mcp.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "49:6"
      },
      "file": "src/builtin_mcp.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:1"
      },
      "file": "src/builtin_mcp.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:1"
      },
      "file": "src/builtin_mcp.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "150:80"
      },
      "file": "src/builtin_mcp.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "150:80"
      },
      "file": "src/builtin_mcp.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "CalDAV \u2192 local SQLite sync.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/caldav_sync.py",
      "id": "caldav_sync_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "validate_caldav_url, sync_caldav",
        "summary": "CalDAV \u2192 local SQLite sync."
      },
      "file": "src/caldav_sync.py",
      "id": "caldav_sync"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_private_caldav_allowed, _validate_caldav_address, _validate_caldav_ip, _resolve_caldav_host_ips, _validate_caldav_hostname, _stable_cal_id, _to_utc_naive, _find_existing_event, _google_caldav_events_url, _open_url_as_calendar, _sync_blocking, _load_caldav_accounts",
        "module_kind": "hmmm",
        "module_name": "caldav_sync",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "validate_caldav_url, sync_caldav",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "CalDAV \u2192 local SQLite sync.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/caldav_sync.py",
      "id": "caldav_sync"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "123:14"
      },
      "file": "src/caldav_sync.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "123:14"
      },
      "file": "src/caldav_sync.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "18:2"
      },
      "file": "src/caldav_sync.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "18:2"
      },
      "file": "src/caldav_sync.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "331:129"
      },
      "file": "src/caldav_sync.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "331:129"
      },
      "file": "src/caldav_sync.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "CalDAV write-back: push local create/update/delete out to the remote (800).",
        "user_data_boundary": "hmmm"
      },
      "file": "src/caldav_writeback.py",
      "id": "caldav_writeback_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "build_event_ical, find_remote_calendar, push_event, writeback_event",
        "summary": "CalDAV write-back: push local create/update/delete out to the remote (800)."
      },
      "file": "src/caldav_writeback.py",
      "id": "caldav_writeback"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_stable_cal_id, _discover_calendars, _writeback_blocking",
        "module_kind": "hmmm",
        "module_name": "caldav_writeback",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "build_event_ical, find_remote_calendar, push_event, writeback_event",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "CalDAV write-back: push local create/update/delete out to the remote (800).",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/caldav_writeback.py",
      "id": "caldav_writeback"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "56:7"
      },
      "file": "src/caldav_writeback.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "56:7"
      },
      "file": "src/caldav_writeback.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:4"
      },
      "file": "src/caldav_writeback.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:4"
      },
      "file": "src/caldav_writeback.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "134:73"
      },
      "file": "src/caldav_writeback.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "134:73"
      },
      "file": "src/caldav_writeback.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Handler for chat endpoint operations.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/chat_handler.py",
      "id": "chat_handler_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ChatHandler",
        "summary": "Handler for chat endpoint operations."
      },
      "file": "src/chat_handler.py",
      "id": "chat_handler"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "chat_handler",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ChatHandler",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Handler for chat endpoint operations.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/chat_handler.py",
      "id": "chat_handler"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "77:8"
      },
      "file": "src/chat_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "77:8"
      },
      "file": "src/chat_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "src/chat_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:1"
      },
      "file": "src/chat_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "231:76"
      },
      "file": "src/chat_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "231:76"
      },
      "file": "src/chat_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "URL extraction, message/upload validation, request parsing.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/chat_helpers.py",
      "id": "chat_helpers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "extract_urls, is_vision_model, lmstudio_supports_vision, model_supports_vision, validate_message, validate_file_upload, coerce_message_and_session",
        "summary": "URL extraction, message/upload validation, request parsing."
      },
      "file": "src/chat_helpers.py",
      "id": "chat_helpers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_is_local_host, _probe_lmstudio_models",
        "module_kind": "hmmm",
        "module_name": "chat_helpers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "extract_urls, is_vision_model, lmstudio_supports_vision, model_supports_vision, validate_message, validate_file_upload, coerce_message_and_session",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "URL extraction, message/upload validation, request parsing.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/chat_helpers.py",
      "id": "chat_helpers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "58:9"
      },
      "file": "src/chat_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "58:9"
      },
      "file": "src/chat_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:7"
      },
      "file": "src/chat_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:7"
      },
      "file": "src/chat_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "226:73"
      },
      "file": "src/chat_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "226:73"
      },
      "file": "src/chat_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/chat_processor.py",
      "id": "chat_processor_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ChatProcessor",
        "summary": "hmmm"
      },
      "file": "src/chat_processor.py",
      "id": "chat_processor"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_content_tokens",
        "module_kind": "hmmm",
        "module_name": "chat_processor",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ChatProcessor",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/chat_processor.py",
      "id": "chat_processor"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "84:5"
      },
      "file": "src/chat_processor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "84:5"
      },
      "file": "src/chat_processor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:1"
      },
      "file": "src/chat_processor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:1"
      },
      "file": "src/chat_processor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "252:72"
      },
      "file": "src/chat_processor.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "252:72"
      },
      "file": "src/chat_processor.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "chroma_client.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/chroma_client.py",
      "id": "chroma_client_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "get_chroma_client, reset_client",
        "summary": "chroma_client.py"
      },
      "file": "src/chroma_client.py",
      "id": "chroma_client"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_port_open",
        "module_kind": "hmmm",
        "module_name": "chroma_client",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "get_chroma_client, reset_client",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "chroma_client.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/chroma_client.py",
      "id": "chroma_client"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:3"
      },
      "file": "src/chroma_client.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:3"
      },
      "file": "src/chroma_client.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "src/chroma_client.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "src/chroma_client.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "39:49"
      },
      "file": "src/chroma_client.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "39:49"
      },
      "file": "src/chroma_client.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/cleanup_service.py",
      "id": "cleanup_service_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "CleanupConfig, archive_inactive_sessions, cleanup_old_sessions, get_cleanup_preview, cleanup_sessions",
        "summary": "hmmm"
      },
      "file": "src/cleanup_service.py",
      "id": "cleanup_service"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_utcnow, _apply_owner_filter",
        "module_kind": "hmmm",
        "module_name": "cleanup_service",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "CleanupConfig, archive_inactive_sessions, cleanup_old_sessions, get_cleanup_preview, cleanup_sessions",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/cleanup_service.py",
      "id": "cleanup_service"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "58:7"
      },
      "file": "src/cleanup_service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "58:7"
      },
      "file": "src/cleanup_service.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:5"
      },
      "file": "src/cleanup_service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:5"
      },
      "file": "src/cleanup_service.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "195:74"
      },
      "file": "src/cleanup_service.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "195:74"
      },
      "file": "src/cleanup_service.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/config.py",
      "id": "config_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "DataConfig, LLMConfig, SearchConfig, SecurityConfig, AppConfig, create_directories, validate_config",
        "summary": "hmmm"
      },
      "file": "src/config.py",
      "id": "config"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "config",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "DataConfig, LLMConfig, SearchConfig, SecurityConfig, AppConfig, create_directories, validate_config",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/config.py",
      "id": "config"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "63:8"
      },
      "file": "src/config.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "63:8"
      },
      "file": "src/config.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:7"
      },
      "file": "src/config.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:7"
      },
      "file": "src/config.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "136:71"
      },
      "file": "src/config.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "136:71"
      },
      "file": "src/config.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Application-wide constants and configuration values.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/constants.py",
      "id": "constants_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Application-wide constants and configuration values."
      },
      "file": "src/constants.py",
      "id": "constants"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "constants",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Application-wide constants and configuration values.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/constants.py",
      "id": "constants"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "17:0"
      },
      "file": "src/constants.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "17:0"
      },
      "file": "src/constants.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:0"
      },
      "file": "src/constants.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:0"
      },
      "file": "src/constants.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "27:42"
      },
      "file": "src/constants.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "27:42"
      },
      "file": "src/constants.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Adaptive input-token budget for the agent loop (1170).",
        "user_data_boundary": "hmmm"
      },
      "file": "src/context_budget.py",
      "id": "context_budget_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "compute_input_token_budget",
        "summary": "Adaptive input-token budget for the agent loop (1170)."
      },
      "file": "src/context_budget.py",
      "id": "context_budget"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "context_budget",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "compute_input_token_budget",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Adaptive input-token budget for the agent loop (1170).",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/context_budget.py",
      "id": "context_budget"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "6:1"
      },
      "file": "src/context_budget.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "6:1"
      },
      "file": "src/context_budget.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:1"
      },
      "file": "src/context_budget.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:1"
      },
      "file": "src/context_budget.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "20:57"
      },
      "file": "src/context_budget.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "20:57"
      },
      "file": "src/context_budget.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "context_compactor.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/context_compactor.py",
      "id": "context_compactor_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "trim_for_context, maybe_compact",
        "summary": "context_compactor.py"
      },
      "file": "src/context_compactor.py",
      "id": "context_compactor"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_content_as_text, _sanitize_tool_messages, _message_text_token_estimate, _truncate_text_to_token_budget, _truncate_tool_call_args, _truncate_message_to_token_budget, _update_session_history",
        "module_kind": "hmmm",
        "module_name": "context_compactor",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "trim_for_context, maybe_compact",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "context_compactor.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/context_compactor.py",
      "id": "context_compactor"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "107:9"
      },
      "file": "src/context_compactor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "107:9"
      },
      "file": "src/context_compactor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:2"
      },
      "file": "src/context_compactor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:2"
      },
      "file": "src/context_compactor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "277:131"
      },
      "file": "src/context_compactor.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "277:131"
      },
      "file": "src/context_compactor.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Cookbook serve lifecycle: kills scheduler-owned serves whose end-of-",
        "user_data_boundary": "hmmm"
      },
      "file": "src/cookbook_serve_lifecycle.py",
      "id": "cookbook_serve_lifecycle_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "cookbook_serve_lifecycle_loop",
        "summary": "Cookbook serve lifecycle: kills scheduler-owned serves whose end-of-"
      },
      "file": "src/cookbook_serve_lifecycle.py",
      "id": "cookbook_serve_lifecycle"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_internal_headers, _delete_endpoint_for_task, _stop_serve, _tick",
        "module_kind": "hmmm",
        "module_name": "cookbook_serve_lifecycle",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "cookbook_serve_lifecycle_loop",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Cookbook serve lifecycle: kills scheduler-owned serves whose end-of-",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/cookbook_serve_lifecycle.py",
      "id": "cookbook_serve_lifecycle"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "54:5"
      },
      "file": "src/cookbook_serve_lifecycle.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "54:5"
      },
      "file": "src/cookbook_serve_lifecycle.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:1"
      },
      "file": "src/cookbook_serve_lifecycle.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:1"
      },
      "file": "src/cookbook_serve_lifecycle.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "140:67"
      },
      "file": "src/cookbook_serve_lifecycle.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "140:67"
      },
      "file": "src/cookbook_serve_lifecycle.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "GitHub Copilot provider support.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/copilot.py",
      "id": "copilot_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "device_code_url, access_token_url, normalize_domain, enterprise_base, is_copilot_base, copilot_headers, request_device_code, poll_access_token, fetch_models, request_flags, apply_request_headers",
        "summary": "GitHub Copilot provider support."
      },
      "file": "src/copilot.py",
      "id": "copilot"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_oauth_post_headers",
        "module_kind": "hmmm",
        "module_name": "copilot",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "device_code_url, access_token_url, normalize_domain, enterprise_base, is_copilot_base, copilot_headers, request_device_code, poll_access_token, fetch_models, request_flags, apply_request_headers",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "GitHub Copilot provider support.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/copilot.py",
      "id": "copilot"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "33:13"
      },
      "file": "src/copilot.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "33:13"
      },
      "file": "src/copilot.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:11"
      },
      "file": "src/copilot.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:11"
      },
      "file": "src/copilot.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "135:103"
      },
      "file": "src/copilot.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "135:103"
      },
      "file": "src/copilot.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/database.py",
      "id": "database_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "hmmm"
      },
      "file": "src/database.py",
      "id": "database"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "database",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/database.py",
      "id": "database"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/database.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/database.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/database.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/database.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "35:34"
      },
      "file": "src/database.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "35:34"
      },
      "file": "src/database.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "IterResearch-style deep research engine.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/deep_research.py",
      "id": "deep_research_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "current_date_context, DeepResearcher",
        "summary": "IterResearch-style deep research engine."
      },
      "file": "src/deep_research.py",
      "id": "deep_research"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "deep_research",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "current_date_context, DeepResearcher",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "IterResearch-style deep research engine.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/deep_research.py",
      "id": "deep_research"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "195:23"
      },
      "file": "src/deep_research.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "195:23"
      },
      "file": "src/deep_research.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:2"
      },
      "file": "src/deep_research.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:2"
      },
      "file": "src/deep_research.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "668:179"
      },
      "file": "src/deep_research.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "668:179"
      },
      "file": "src/deep_research.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "document_actions.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/document_actions.py",
      "id": "document_actions_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "run_document_tidy",
        "summary": "document_actions.py"
      },
      "file": "src/document_actions.py",
      "id": "document_actions"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_norm_title, _content_fingerprint, _real_len",
        "module_kind": "hmmm",
        "module_name": "document_actions",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "run_document_tidy",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "document_actions.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/document_actions.py",
      "id": "document_actions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "53:4"
      },
      "file": "src/document_actions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "53:4"
      },
      "file": "src/document_actions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/document_actions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/document_actions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "113:71"
      },
      "file": "src/document_actions.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "113:71"
      },
      "file": "src/document_actions.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Document processing: PDF/OCR extraction, text file handling, image VL analysis, user content building.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/document_processor.py",
      "id": "document_processor_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "strip_pdf_content_marker, analyze_image_with_vl_result, analyze_image_with_vl, build_user_content",
        "summary": "Document processing: PDF/OCR extraction, text file handling, image VL analysis, user content building."
      },
      "file": "src/document_processor.py",
      "id": "document_processor"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_is_text_file, _process_text_file, _process_pdf, _truncate_inline, _fit_inline_attachment_text, _process_office_document, _load_vl_settings, _resolve_vl_model",
        "module_kind": "hmmm",
        "module_name": "document_processor",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "strip_pdf_content_marker, analyze_image_with_vl_result, analyze_image_with_vl, build_user_content",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Document processing: PDF/OCR extraction, text file handling, image VL analysis, user content building.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/document_processor.py",
      "id": "document_processor"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "126:12"
      },
      "file": "src/document_processor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "126:12"
      },
      "file": "src/document_processor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "17:4"
      },
      "file": "src/document_processor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "17:4"
      },
      "file": "src/document_processor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "423:86"
      },
      "file": "src/document_processor.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "423:86"
      },
      "file": "src/document_processor.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_thread_parser.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/email_thread_parser.py",
      "id": "email_thread_parser_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "parse_thread",
        "summary": "email_thread_parser.py"
      },
      "file": "src/email_thread_parser.py",
      "id": "email_thread_parser"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_extract_quote_meta, _strip_mashed_header, _normalize_body, _outlook_header_block_end, _parse_plaintext, _escape_to_html, _is_quote_container, _parse_html",
        "module_kind": "hmmm",
        "module_name": "email_thread_parser",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "parse_thread",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "email_thread_parser.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/email_thread_parser.py",
      "id": "email_thread_parser"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "142:15"
      },
      "file": "src/email_thread_parser.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "142:15"
      },
      "file": "src/email_thread_parser.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/email_thread_parser.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/email_thread_parser.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "418:164"
      },
      "file": "src/email_thread_parser.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "418:164"
      },
      "file": "src/email_thread_parser.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "embeddings.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/embeddings.py",
      "id": "embeddings_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "EmbeddingClient, FastEmbedClient, reset_http_embed_state, get_embedding_client",
        "summary": "embeddings.py"
      },
      "file": "src/embeddings.py",
      "id": "embeddings"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_load_persisted_endpoint",
        "module_kind": "hmmm",
        "module_name": "embeddings",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "EmbeddingClient, FastEmbedClient, reset_http_embed_state, get_embedding_client",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "embeddings.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/embeddings.py",
      "id": "embeddings"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "62:11"
      },
      "file": "src/embeddings.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "62:11"
      },
      "file": "src/embeddings.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:4"
      },
      "file": "src/embeddings.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:4"
      },
      "file": "src/embeddings.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "165:85"
      },
      "file": "src/embeddings.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "165:85"
      },
      "file": "src/embeddings.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Unified endpoint resolution for all backend services.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/endpoint_resolver.py",
      "id": "endpoint_resolver_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "resolve_url, normalize_base, build_chat_url, build_models_url, build_headers, resolve_endpoint, resolve_endpoint_by_id, resolve_chat_fallback_candidates, resolve_utility_fallback_candidates, resolve_vision_fallback_candidates",
        "summary": "Unified endpoint resolution for all backend services."
      },
      "file": "src/endpoint_resolver.py",
      "id": "endpoint_resolver"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_first_chat_model, _endpoint_cached_models, _endpoint_hidden_models, _endpoint_enabled_models, _resolve_tailscale_host, _anthropic_api_root, _ollama_api_root, _resolve_fallback_candidates",
        "module_kind": "hmmm",
        "module_name": "endpoint_resolver",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "resolve_url, normalize_base, build_chat_url, build_models_url, build_headers, resolve_endpoint, resolve_endpoint_by_id, resolve_chat_fallback_candidates, resolve_utility_fallback_candidates, resolve_vision_fallback_candidates",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Unified endpoint resolution for all backend services.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/endpoint_resolver.py",
      "id": "endpoint_resolver"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "97:19"
      },
      "file": "src/endpoint_resolver.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "97:19"
      },
      "file": "src/endpoint_resolver.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "15:10"
      },
      "file": "src/endpoint_resolver.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "15:10"
      },
      "file": "src/endpoint_resolver.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "261:96"
      },
      "file": "src/endpoint_resolver.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "261:96"
      },
      "file": "src/endpoint_resolver.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "event_bus.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/event_bus.py",
      "id": "event_bus_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "set_task_scheduler, get_task_scheduler, fire_event",
        "summary": "event_bus.py"
      },
      "file": "src/event_bus.py",
      "id": "event_bus"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_resolve_event_owner, _handle_event",
        "module_kind": "hmmm",
        "module_name": "event_bus",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "set_task_scheduler, get_task_scheduler, fire_event",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "event_bus.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/event_bus.py",
      "id": "event_bus"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "28:5"
      },
      "file": "src/event_bus.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "28:5"
      },
      "file": "src/event_bus.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:3"
      },
      "file": "src/event_bus.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:3"
      },
      "file": "src/event_bus.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "78:56"
      },
      "file": "src/event_bus.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "78:56"
      },
      "file": "src/event_bus.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Custom exceptions for the application.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/exceptions.py",
      "id": "exceptions_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "SessionNotFoundError, InvalidFileUploadError, LLMServiceError, WebSearchError",
        "summary": "Custom exceptions for the application."
      },
      "file": "src/exceptions.py",
      "id": "exceptions"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "exceptions",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "SessionNotFoundError, InvalidFileUploadError, LLMServiceError, WebSearchError",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Custom exceptions for the application.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/exceptions.py",
      "id": "exceptions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:8"
      },
      "file": "src/exceptions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:8"
      },
      "file": "src/exceptions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:4"
      },
      "file": "src/exceptions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:4"
      },
      "file": "src/exceptions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "19:38"
      },
      "file": "src/exceptions.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "19:38"
      },
      "file": "src/exceptions.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/generated_images.py",
      "id": "generated_images_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "resolve_generated_image_path",
        "summary": "hmmm"
      },
      "file": "src/generated_images.py",
      "id": "generated_images"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "generated_images",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "resolve_generated_image_path",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/generated_images.py",
      "id": "generated_images"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "10:1"
      },
      "file": "src/generated_images.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "10:1"
      },
      "file": "src/generated_images.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/generated_images.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/generated_images.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "25:32"
      },
      "file": "src/generated_images.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "25:32"
      },
      "file": "src/generated_images.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Goal-based content extraction prompt inspired by Alibaba Tongyi DeepResearch.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/goal_based_extractor.py",
      "id": "goal_based_extractor_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Goal-based content extraction prompt inspired by Alibaba Tongyi DeepResearch."
      },
      "file": "src/goal_based_extractor.py",
      "id": "goal_based_extractor"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "goal_based_extractor",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Goal-based content extraction prompt inspired by Alibaba Tongyi DeepResearch.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/goal_based_extractor.py",
      "id": "goal_based_extractor"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/goal_based_extractor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/goal_based_extractor.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "src/goal_based_extractor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:0"
      },
      "file": "src/goal_based_extractor.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "13:40"
      },
      "file": "src/goal_based_extractor.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "13:40"
      },
      "file": "src/goal_based_extractor.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/integrations.py",
      "id": "integrations_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "mask_integration_secret, load_integrations, save_integrations, get_integration, add_integration, update_integration, delete_integration, execute_api_call, get_integrations_prompt, migrate_from_settings",
        "summary": "hmmm"
      },
      "file": "src/integrations.py",
      "id": "integrations"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_ensure_data_dir, _encrypt_integration_secrets, _decrypt_integration_secrets, _has_plaintext_api_key, _strip_html_tags, _find_integration",
        "module_kind": "hmmm",
        "module_name": "integrations",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "mask_integration_secret, load_integrations, save_integrations, get_integration, add_integration, update_integration, delete_integration, execute_api_call, get_integrations_prompt, migrate_from_settings",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/integrations.py",
      "id": "integrations"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "117:16"
      },
      "file": "src/integrations.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "117:16"
      },
      "file": "src/integrations.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:10"
      },
      "file": "src/integrations.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:10"
      },
      "file": "src/integrations.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "391:77"
      },
      "file": "src/integrations.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "391:77"
      },
      "file": "src/integrations.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/llm_core.py",
      "id": "llm_core_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "LLMConfig, note_model_activity, seconds_since_model_activity, list_model_ids, normalize_model_id, llm_call, llm_call_with_fallback, llm_call_async_with_fallback, llm_call_async, stream_llm, stream_llm_with_fallback",
        "summary": "hmmm"
      },
      "file": "src/llm_core.py",
      "id": "llm_core"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_get_cache_key, _harmony_suffix_hold_len, _HarmonyStreamRouter, _stream_delta_event, _model_activity_key, _host_key, _is_host_dead, _mark_host_dead, _clear_host_dead, _get_http_client, _get_cached_response, _set_cached_response, _is_ollama_native_url, _ollama_api_root, _normalize_ollama_url, _ollama_normalize_tool_messages, _build_ollama_payload, _parse_ollama_response, _host_match, _detect_provider, _provider_headers, _provider_label, _format_upstream_error, _uses_max_completion_tokens, _restricts_temperature, _supports_thinking, _convert_openai_content_to_anthropic, _build_anthropic_payload, _build_anthropic_headers, _parse_anthropic_response, _as_content_blocks, _sanitize_llm_messages, _normalize_anthropic_url, _model_list_base, _parse_model_cache, _configured_cached_model_ids, _dedupe_candidates, _summarize_stream_error",
        "module_kind": "hmmm",
        "module_name": "llm_core",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "LLMConfig, note_model_activity, seconds_since_model_activity, list_model_ids, normalize_model_id, llm_call, llm_call_with_fallback, llm_call_async_with_fallback, llm_call_async, stream_llm, stream_llm_with_fallback",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/llm_core.py",
      "id": "llm_core"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "543:57"
      },
      "file": "src/llm_core.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "543:57"
      },
      "file": "src/llm_core.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "22:11"
      },
      "file": "src/llm_core.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "22:11"
      },
      "file": "src/llm_core.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1366:334"
      },
      "file": "src/llm_core.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1366:334"
      },
      "file": "src/llm_core.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Helpers for the optional markitdown document-extraction dependency.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/markitdown_runtime.py",
      "id": "markitdown_runtime_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "is_markitdown_format, load_markitdown, convert_to_markdown",
        "summary": "Helpers for the optional markitdown document-extraction dependency."
      },
      "file": "src/markitdown_runtime.py",
      "id": "markitdown_runtime"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "markitdown_runtime",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "is_markitdown_format, load_markitdown, convert_to_markdown",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Helpers for the optional markitdown document-extraction dependency.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/markitdown_runtime.py",
      "id": "markitdown_runtime"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:3"
      },
      "file": "src/markitdown_runtime.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:3"
      },
      "file": "src/markitdown_runtime.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:3"
      },
      "file": "src/markitdown_runtime.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:3"
      },
      "file": "src/markitdown_runtime.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "33:49"
      },
      "file": "src/markitdown_runtime.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "33:49"
      },
      "file": "src/markitdown_runtime.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "mcp_manager.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/mcp_manager.py",
      "id": "mcp_manager_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "mcp_tool_is_readonly, McpManager",
        "summary": "mcp_manager.py"
      },
      "file": "src/mcp_manager.py",
      "id": "mcp_manager"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_format_mcp_connection_error, _sanitize_schema_token, _format_mcp_params",
        "module_kind": "hmmm",
        "module_name": "mcp_manager",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "mcp_tool_is_readonly, McpManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "mcp_manager.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/mcp_manager.py",
      "id": "mcp_manager"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "163:24"
      },
      "file": "src/mcp_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "163:24"
      },
      "file": "src/mcp_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "21:2"
      },
      "file": "src/mcp_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "21:2"
      },
      "file": "src/mcp_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "483:138"
      },
      "file": "src/mcp_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "483:138"
      },
      "file": "src/mcp_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "mcp_oauth.py \u2014 generic OAuth for remote (Streamable HTTP) MCP servers.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/mcp_oauth.py",
      "id": "mcp_oauth_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "register_pending, resolve_pending, pop_auth_url, clear_auth_url, DbTokenStorage, build_provider",
        "summary": "mcp_oauth.py \u2014 generic OAuth for remote (Streamable HTTP) MCP servers."
      },
      "file": "src/mcp_oauth.py",
      "id": "mcp_oauth"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_prune_stale, _discard_pending",
        "module_kind": "hmmm",
        "module_name": "mcp_oauth",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "register_pending, resolve_pending, pop_auth_url, clear_auth_url, DbTokenStorage, build_provider",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "mcp_oauth.py \u2014 generic OAuth for remote (Streamable HTTP) MCP servers.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/mcp_oauth.py",
      "id": "mcp_oauth"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "52:17"
      },
      "file": "src/mcp_oauth.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "52:17"
      },
      "file": "src/mcp_oauth.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "14:6"
      },
      "file": "src/mcp_oauth.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "14:6"
      },
      "file": "src/mcp_oauth.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "129:63"
      },
      "file": "src/mcp_oauth.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "129:63"
      },
      "file": "src/mcp_oauth.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/memory.py",
      "id": "memory_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "tokenize, get_text_similarity, MemoryManager",
        "summary": "hmmm"
      },
      "file": "src/memory.py",
      "id": "memory"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "memory",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "tokenize, get_text_similarity, MemoryManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/memory.py",
      "id": "memory"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "103:18"
      },
      "file": "src/memory.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "103:18"
      },
      "file": "src/memory.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:3"
      },
      "file": "src/memory.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:3"
      },
      "file": "src/memory.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "265:93"
      },
      "file": "src/memory.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "265:93"
      },
      "file": "src/memory.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Memory provider interfaces for native and external memory systems.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/memory_provider.py",
      "id": "memory_provider_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "MemoryRecord, MemorySearchHit, MemoryProvider, NativeMemoryProvider, MemoryProviderRegistry",
        "summary": "Memory provider interfaces for native and external memory systems."
      },
      "file": "src/memory_provider.py",
      "id": "memory_provider"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "memory_provider",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "MemoryRecord, MemorySearchHit, MemoryProvider, NativeMemoryProvider, MemoryProviderRegistry",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Memory provider interfaces for native and external memory systems.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/memory_provider.py",
      "id": "memory_provider"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "74:28"
      },
      "file": "src/memory_provider.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "74:28"
      },
      "file": "src/memory_provider.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:5"
      },
      "file": "src/memory_provider.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:5"
      },
      "file": "src/memory_provider.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "249:50"
      },
      "file": "src/memory_provider.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "249:50"
      },
      "file": "src/memory_provider.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "memory_vector.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/memory_vector.py",
      "id": "memory_vector_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "MemoryVectorStore",
        "summary": "memory_vector.py"
      },
      "file": "src/memory_vector.py",
      "id": "memory_vector"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "memory_vector",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "MemoryVectorStore",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "memory_vector.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/memory_vector.py",
      "id": "memory_vector"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "39:11"
      },
      "file": "src/memory_vector.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "39:11"
      },
      "file": "src/memory_vector.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/memory_vector.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/memory_vector.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "123:53"
      },
      "file": "src/memory_vector.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "123:53"
      },
      "file": "src/memory_vector.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "model_context.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/model_context.py",
      "id": "model_context_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "get_context_length, estimate_tokens",
        "summary": "model_context.py"
      },
      "file": "src/model_context.py",
      "id": "model_context"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_normalize_base_for_compare, _configured_endpoint_kind, _is_local_endpoint, _lookup_known, _query_context_length",
        "module_kind": "hmmm",
        "module_name": "model_context",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "get_context_length, estimate_tokens",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "model_context.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/model_context.py",
      "id": "model_context"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "76:7"
      },
      "file": "src/model_context.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "76:7"
      },
      "file": "src/model_context.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:2"
      },
      "file": "src/model_context.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:2"
      },
      "file": "src/model_context.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "264:108"
      },
      "file": "src/model_context.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "264:108"
      },
      "file": "src/model_context.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/model_discovery.py",
      "id": "model_discovery_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "discover_tailscale_hosts, ModelDiscovery",
        "summary": "hmmm"
      },
      "file": "src/model_discovery.py",
      "id": "model_discovery"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_parse_tailscale_status, _first_tailscale_ipv4",
        "module_kind": "hmmm",
        "module_name": "model_discovery",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "discover_tailscale_hosts, ModelDiscovery",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/model_discovery.py",
      "id": "model_discovery"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "67:10"
      },
      "file": "src/model_discovery.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "67:10"
      },
      "file": "src/model_discovery.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:2"
      },
      "file": "src/model_discovery.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:2"
      },
      "file": "src/model_discovery.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "182:52"
      },
      "file": "src/model_discovery.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "182:52"
      },
      "file": "src/model_discovery.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Bridge between extracted PDF form fields and the document editor.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/pdf_form_doc.py",
      "id": "pdf_form_doc_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "parse_markdown_annotations, sidecar_path, save_field_sidecar, load_field_sidecar, find_source_upload_id, render_plain_pdf_markdown, create_plain_pdf_document, parse_markdown_to_values, render_form_as_markdown, create_form_markdown_document",
        "summary": "Bridge between extracted PDF form fields and the document editor."
      },
      "file": "src/pdf_form_doc.py",
      "id": "pdf_form_doc"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_unescape_annotation_value, _encode_name, _decode_name, _checkbox_marker, _flatten, _format_field_bullet",
        "module_kind": "hmmm",
        "module_name": "pdf_form_doc",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "parse_markdown_annotations, sidecar_path, save_field_sidecar, load_field_sidecar, find_source_upload_id, render_plain_pdf_markdown, create_plain_pdf_document, parse_markdown_to_values, render_form_as_markdown, create_form_markdown_document",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Bridge between extracted PDF form fields and the document editor.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/pdf_form_doc.py",
      "id": "pdf_form_doc"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "105:16"
      },
      "file": "src/pdf_form_doc.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "105:16"
      },
      "file": "src/pdf_form_doc.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:10"
      },
      "file": "src/pdf_form_doc.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "12:10"
      },
      "file": "src/pdf_form_doc.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "287:121"
      },
      "file": "src/pdf_form_doc.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "287:121"
      },
      "file": "src/pdf_form_doc.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "PDF AcroForm field detection and extraction.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/pdf_forms.py",
      "id": "pdf_forms_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "has_form_fields, extract_fields, stamp_signatures, stamp_annotations, fill_fields",
        "summary": "PDF AcroForm field detection and extraction."
      },
      "file": "src/pdf_forms.py",
      "id": "pdf_forms"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_require_fitz, _widget_type_names, _infer_label, _widget_on_state",
        "module_kind": "hmmm",
        "module_name": "pdf_forms",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "has_form_fields, extract_fields, stamp_signatures, stamp_annotations, fill_fields",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "PDF AcroForm field detection and extraction.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/pdf_forms.py",
      "id": "pdf_forms"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "86:10"
      },
      "file": "src/pdf_forms.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "86:10"
      },
      "file": "src/pdf_forms.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:5"
      },
      "file": "src/pdf_forms.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:5"
      },
      "file": "src/pdf_forms.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "278:113"
      },
      "file": "src/pdf_forms.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "278:113"
      },
      "file": "src/pdf_forms.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Small helpers for optional PDF runtime dependencies.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/pdf_runtime.py",
      "id": "pdf_runtime_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "load_pymupdf_for_pdf_viewer",
        "summary": "Small helpers for optional PDF runtime dependencies."
      },
      "file": "src/pdf_runtime.py",
      "id": "pdf_runtime"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "pdf_runtime",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "load_pymupdf_for_pdf_viewer",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Small helpers for optional PDF runtime dependencies.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/pdf_runtime.py",
      "id": "pdf_runtime"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1:1"
      },
      "file": "src/pdf_runtime.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1:1"
      },
      "file": "src/pdf_runtime.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "src/pdf_runtime.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "src/pdf_runtime.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "10:34"
      },
      "file": "src/pdf_runtime.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "10:34"
      },
      "file": "src/pdf_runtime.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/personal_docs.py",
      "id": "personal_docs_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "extract_pdf_text, extract_office_text, PersonalDocsConfig, read_text_file, split_chunks, tokenize, load_personal_index, retrieve_personal_keyword, retrieve_personal, PersonalDocsManager",
        "summary": "hmmm"
      },
      "file": "src/personal_docs.py",
      "id": "personal_docs"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_string_list",
        "module_kind": "hmmm",
        "module_name": "personal_docs",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "extract_pdf_text, extract_office_text, PersonalDocsConfig, read_text_file, split_chunks, tokenize, load_personal_index, retrieve_personal_keyword, retrieve_personal, PersonalDocsManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/personal_docs.py",
      "id": "personal_docs"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "127:26"
      },
      "file": "src/personal_docs.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "127:26"
      },
      "file": "src/personal_docs.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:10"
      },
      "file": "src/personal_docs.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:10"
      },
      "file": "src/personal_docs.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "290:111"
      },
      "file": "src/personal_docs.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "290:111"
      },
      "file": "src/personal_docs.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/preset_manager.py",
      "id": "preset_manager_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "PresetManager",
        "summary": "hmmm"
      },
      "file": "src/preset_manager.py",
      "id": "preset_manager"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "preset_manager",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "PresetManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/preset_manager.py",
      "id": "preset_manager"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "40:12"
      },
      "file": "src/preset_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "40:12"
      },
      "file": "src/preset_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/preset_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/preset_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "120:80"
      },
      "file": "src/preset_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "120:80"
      },
      "file": "src/preset_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Prompt-injection hardening helpers.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/prompt_security.py",
      "id": "prompt_security_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "untrusted_context_message",
        "summary": "Prompt-injection hardening helpers."
      },
      "file": "src/prompt_security.py",
      "id": "prompt_security"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "prompt_security",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "untrusted_context_message",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Prompt-injection hardening helpers.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/prompt_security.py",
      "id": "prompt_security"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1:1"
      },
      "file": "src/prompt_security.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1:1"
      },
      "file": "src/prompt_security.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:1"
      },
      "file": "src/prompt_security.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:1"
      },
      "file": "src/prompt_security.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "30:34"
      },
      "file": "src/prompt_security.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "30:34"
      },
      "file": "src/prompt_security.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "rag_manager.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/rag_manager.py",
      "id": "rag_manager_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "RAGManager",
        "summary": "rag_manager.py"
      },
      "file": "src/rag_manager.py",
      "id": "rag_manager"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "rag_manager",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "RAGManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "rag_manager.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/rag_manager.py",
      "id": "rag_manager"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "10:9"
      },
      "file": "src/rag_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "10:9"
      },
      "file": "src/rag_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/rag_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/rag_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "28:50"
      },
      "file": "src/rag_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "28:50"
      },
      "file": "src/rag_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "RAG singleton instance for the application.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/rag_singleton.py",
      "id": "rag_singleton_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "get_rag_manager",
        "summary": "RAG singleton instance for the application."
      },
      "file": "src/rag_singleton.py",
      "id": "rag_singleton"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "rag_singleton",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "get_rag_manager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "RAG singleton instance for the application.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/rag_singleton.py",
      "id": "rag_singleton"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "9:1"
      },
      "file": "src/rag_singleton.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "9:1"
      },
      "file": "src/rag_singleton.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/rag_singleton.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/rag_singleton.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "33:46"
      },
      "file": "src/rag_singleton.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "33:46"
      },
      "file": "src/rag_singleton.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "rag_vector.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/rag_vector.py",
      "id": "rag_vector_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "VectorRAG",
        "summary": "rag_vector.py"
      },
      "file": "src/rag_vector.py",
      "id": "rag_vector"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_generate_doc_id",
        "module_kind": "hmmm",
        "module_name": "rag_vector",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "VectorRAG",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "rag_vector.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/rag_vector.py",
      "id": "rag_vector"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "115:19"
      },
      "file": "src/rag_vector.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "115:19"
      },
      "file": "src/rag_vector.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:1"
      },
      "file": "src/rag_vector.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:1"
      },
      "file": "src/rag_vector.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "376:103"
      },
      "file": "src/rag_vector.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "376:103"
      },
      "file": "src/rag_vector.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Generic in-memory rate limiter \u2014 sliding window, keyed by IP.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/rate_limiter.py",
      "id": "rate_limiter_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "RateLimiter",
        "summary": "Generic in-memory rate limiter \u2014 sliding window, keyed by IP."
      },
      "file": "src/rate_limiter.py",
      "id": "rate_limiter"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "rate_limiter",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "RateLimiter",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Generic in-memory rate limiter \u2014 sliding window, keyed by IP.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/rate_limiter.py",
      "id": "rate_limiter"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "12:4"
      },
      "file": "src/rate_limiter.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "12:4"
      },
      "file": "src/rate_limiter.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "src/rate_limiter.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:1"
      },
      "file": "src/rate_limiter.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "32:42"
      },
      "file": "src/rate_limiter.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "32:42"
      },
      "file": "src/rate_limiter.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Ithaca anchor \u2014 local-instance readiness / integrity self-check.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/readiness.py",
      "id": "readiness_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "check_readiness",
        "summary": "Ithaca anchor \u2014 local-instance readiness / integrity self-check."
      },
      "file": "src/readiness.py",
      "id": "readiness"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "readiness",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "check_readiness",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Ithaca anchor \u2014 local-instance readiness / integrity self-check.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/readiness.py",
      "id": "readiness"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:1"
      },
      "file": "src/readiness.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:1"
      },
      "file": "src/readiness.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "src/readiness.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "src/readiness.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "37:46"
      },
      "file": "src/readiness.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "37:46"
      },
      "file": "src/readiness.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/request_models.py",
      "id": "request_models_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ChatRequest, SessionCreateRequest, MemoryAddRequest, MemoryUpdateRequest, PresetUpdateRequest, DirectoryRequest, ErrorResponse, UploadResponse, SessionResponse, MemoryResponse",
        "summary": "hmmm"
      },
      "file": "src/request_models.py",
      "id": "request_models"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "request_models",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ChatRequest, SessionCreateRequest, MemoryAddRequest, MemoryUpdateRequest, PresetUpdateRequest, DirectoryRequest, ErrorResponse, UploadResponse, SessionResponse, MemoryResponse",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/request_models.py",
      "id": "request_models"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "50:13"
      },
      "file": "src/request_models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "50:13"
      },
      "file": "src/request_models.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:10"
      },
      "file": "src/request_models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "3:10"
      },
      "file": "src/request_models.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "109:36"
      },
      "file": "src/request_models.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "109:36"
      },
      "file": "src/request_models.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Handler for research service integration with expandable UI support.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/research_handler.py",
      "id": "research_handler_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ResearchHandler",
        "summary": "Handler for research service integration with expandable UI support."
      },
      "file": "src/research_handler.py",
      "id": "research_handler"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_bounded_int, _format_probe_failure, _research_json_path",
        "module_kind": "hmmm",
        "module_name": "research_handler",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ResearchHandler",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Handler for research service integration with expandable UI support.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/research_handler.py",
      "id": "research_handler"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "227:30"
      },
      "file": "src/research_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "227:30"
      },
      "file": "src/research_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "22:1"
      },
      "file": "src/research_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "22:1"
      },
      "file": "src/research_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "731:144"
      },
      "file": "src/research_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "731:144"
      },
      "file": "src/research_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared utilities for the deep research system.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/research_utils.py",
      "id": "research_utils_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "strip_thinking, is_low_quality",
        "summary": "Shared utilities for the deep research system."
      },
      "file": "src/research_utils.py",
      "id": "research_utils"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "research_utils",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "strip_thinking, is_low_quality",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared utilities for the deep research system.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/research_utils.py",
      "id": "research_utils"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:2"
      },
      "file": "src/research_utils.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:2"
      },
      "file": "src/research_utils.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:2"
      },
      "file": "src/research_utils.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:2"
      },
      "file": "src/research_utils.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "31:55"
      },
      "file": "src/research_utils.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "31:55"
      },
      "file": "src/research_utils.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search package \u2014 drop-in replacement for the monolithic search_engine module.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/__init__.py",
      "id": "search_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Search package \u2014 drop-in replacement for the monolithic search_engine module."
      },
      "file": "src/search/__init__.py",
      "id": "search"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "search",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Search package \u2014 drop-in replacement for the monolithic search_engine module.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/__init__.py",
      "id": "search"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/__init__.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/search/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/search/__init__.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "26:33"
      },
      "file": "src/search/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "26:33"
      },
      "file": "src/search/__init__.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility re-export shim for the live analytics module.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/analytics.py",
      "id": "analytics_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Compatibility re-export shim for the live analytics module."
      },
      "file": "src/search/analytics.py",
      "id": "analytics"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "analytics",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility re-export shim for the live analytics module.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/analytics.py",
      "id": "analytics"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/analytics.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/analytics.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/analytics.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/analytics.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:37"
      },
      "file": "src/search/analytics.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:37"
      },
      "file": "src/search/analytics.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.cache module.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/cache.py",
      "id": "cache_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Compatibility wrapper for the canonical services.search.cache module."
      },
      "file": "src/search/cache.py",
      "id": "cache"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "cache",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.cache module.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/cache.py",
      "id": "cache"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/cache.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/cache.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/cache.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/cache.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:36"
      },
      "file": "src/search/cache.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:36"
      },
      "file": "src/search/cache.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.content module.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/content.py",
      "id": "content_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Compatibility wrapper for the canonical services.search.content module."
      },
      "file": "src/search/content.py",
      "id": "content"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "content",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.content module.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/content.py",
      "id": "content"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/content.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/content.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/content.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/content.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:36"
      },
      "file": "src/search/content.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:36"
      },
      "file": "src/search/content.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.core module.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/core.py",
      "id": "core_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Compatibility wrapper for the canonical services.search.core module."
      },
      "file": "src/search/core.py",
      "id": "core"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "core",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.core module.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/core.py",
      "id": "core"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/core.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/core.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/core.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/core.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:37"
      },
      "file": "src/search/core.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:37"
      },
      "file": "src/search/core.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.providers module.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/providers.py",
      "id": "providers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Compatibility wrapper for the canonical services.search.providers module."
      },
      "file": "src/search/providers.py",
      "id": "providers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "providers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.providers module.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/providers.py",
      "id": "providers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/providers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/providers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/providers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/providers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:37"
      },
      "file": "src/search/providers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:37"
      },
      "file": "src/search/providers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.query module.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/query.py",
      "id": "query_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Compatibility wrapper for the canonical services.search.query module."
      },
      "file": "src/search/query.py",
      "id": "query"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "query",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility wrapper for the canonical services.search.query module.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/query.py",
      "id": "query"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/query.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/query.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/query.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:0"
      },
      "file": "src/search/query.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:36"
      },
      "file": "src/search/query.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:36"
      },
      "file": "src/search/query.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility re-export shim for the live ranking module.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/ranking.py",
      "id": "ranking_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "none",
        "summary": "Compatibility re-export shim for the live ranking module."
      },
      "file": "src/search/ranking.py",
      "id": "ranking"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "ranking",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "none",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Compatibility re-export shim for the live ranking module.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/search/ranking.py",
      "id": "ranking"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/ranking.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "0:0"
      },
      "file": "src/search/ranking.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:0"
      },
      "file": "src/search/ranking.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:0"
      },
      "file": "src/search/ranking.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "7:37"
      },
      "file": "src/search/ranking.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "7:37"
      },
      "file": "src/search/ranking.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "secret_storage.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/secret_storage.py",
      "id": "secret_storage_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "encrypt, decrypt, is_encrypted",
        "summary": "secret_storage.py"
      },
      "file": "src/secret_storage.py",
      "id": "secret_storage"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_load_or_create_key, _get_fernet",
        "module_kind": "hmmm",
        "module_name": "secret_storage",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "encrypt, decrypt, is_encrypted",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "secret_storage.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/secret_storage.py",
      "id": "secret_storage"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "19:5"
      },
      "file": "src/secret_storage.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "19:5"
      },
      "file": "src/secret_storage.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:3"
      },
      "file": "src/secret_storage.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:3"
      },
      "file": "src/secret_storage.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "45:55"
      },
      "file": "src/secret_storage.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "45:55"
      },
      "file": "src/secret_storage.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "session_actions.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/session_actions.py",
      "id": "session_actions_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "run_auto_sort",
        "summary": "session_actions.py"
      },
      "file": "src/session_actions.py",
      "id": "session_actions"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "session_actions",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "run_auto_sort",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "session_actions.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/session_actions.py",
      "id": "session_actions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "52:1"
      },
      "file": "src/session_actions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "52:1"
      },
      "file": "src/session_actions.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "src/session_actions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:1"
      },
      "file": "src/session_actions.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "167:56"
      },
      "file": "src/session_actions.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "167:56"
      },
      "file": "src/session_actions.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared session transcript search for UI and agent tools.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/session_search.py",
      "id": "session_search_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "SessionSearchResult, search_session_messages",
        "summary": "Shared session transcript search for UI and agent tools."
      },
      "file": "src/session_search.py",
      "id": "session_search"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_iso, _message_to_context, _escape_like, _snippet, _sanitize_fts_query, _is_sqlite_session, _has_fts_table, _owner_filter, _context_for_message, _rows_to_results, _search_like, _search_fts",
        "module_kind": "hmmm",
        "module_name": "session_search",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "SessionSearchResult, search_session_messages",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared session transcript search for UI and agent tools.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/session_search.py",
      "id": "session_search"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "82:15"
      },
      "file": "src/session_search.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "82:15"
      },
      "file": "src/session_search.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "src/session_search.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "10:2"
      },
      "file": "src/session_search.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "282:56"
      },
      "file": "src/session_search.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "282:56"
      },
      "file": "src/session_search.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Centralized settings and features management.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/settings.py",
      "id": "settings_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "load_settings, save_settings, get_setting, is_setting_overridden, get_user_setting, load_features, save_features",
        "summary": "Centralized settings and features management."
      },
      "file": "src/settings.py",
      "id": "settings"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_invalidate_caches",
        "module_kind": "hmmm",
        "module_name": "settings",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "load_settings, save_settings, get_setting, is_setting_overridden, get_user_setting, load_features, save_features",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Centralized settings and features management.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/settings.py",
      "id": "settings"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "24:8"
      },
      "file": "src/settings.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "24:8"
      },
      "file": "src/settings.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:7"
      },
      "file": "src/settings.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:7"
      },
      "file": "src/settings.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "165:134"
      },
      "file": "src/settings.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "165:134"
      },
      "file": "src/settings.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Secret-scrubbing for settings exposed to non-admin / unauthenticated callers.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/settings_scrub.py",
      "id": "settings_scrub_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "is_secret_key, scrub_settings",
        "summary": "Secret-scrubbing for settings exposed to non-admin / unauthenticated callers."
      },
      "file": "src/settings_scrub.py",
      "id": "settings_scrub"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_scrub_value",
        "module_kind": "hmmm",
        "module_name": "settings_scrub",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "is_secret_key, scrub_settings",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Secret-scrubbing for settings exposed to non-admin / unauthenticated callers.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/settings_scrub.py",
      "id": "settings_scrub"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:3"
      },
      "file": "src/settings_scrub.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:3"
      },
      "file": "src/settings_scrub.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:2"
      },
      "file": "src/settings_scrub.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "0:2"
      },
      "file": "src/settings_scrub.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "27:48"
      },
      "file": "src/settings_scrub.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "27:48"
      },
      "file": "src/settings_scrub.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared resolver for background-task AI endpoint (auto-naming, memory, sorting).",
        "user_data_boundary": "hmmm"
      },
      "file": "src/task_endpoint.py",
      "id": "task_endpoint_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "resolve_task_endpoint",
        "summary": "Shared resolver for background-task AI endpoint (auto-naming, memory, sorting)."
      },
      "file": "src/task_endpoint.py",
      "id": "task_endpoint"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "task_endpoint",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "resolve_task_endpoint",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Shared resolver for background-task AI endpoint (auto-naming, memory, sorting).",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/task_endpoint.py",
      "id": "task_endpoint"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1:1"
      },
      "file": "src/task_endpoint.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1:1"
      },
      "file": "src/task_endpoint.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "src/task_endpoint.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:1"
      },
      "file": "src/task_endpoint.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:38"
      },
      "file": "src/task_endpoint.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3:38"
      },
      "file": "src/task_endpoint.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Background scheduler for ScheduledTask execution.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/task_scheduler.py",
      "id": "task_scheduler_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "compute_next_run, TaskScheduler",
        "summary": "Background scheduler for ScheduledTask execution."
      },
      "file": "src/task_scheduler.py",
      "id": "task_scheduler"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_utcnow, _cached, _resolve_task_timezone, _digest_windows",
        "module_kind": "hmmm",
        "module_name": "task_scheduler",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "compute_next_run, TaskScheduler",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Background scheduler for ScheduledTask execution.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/task_scheduler.py",
      "id": "task_scheduler"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "627:40"
      },
      "file": "src/task_scheduler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "627:40"
      },
      "file": "src/task_scheduler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "77:2"
      },
      "file": "src/task_scheduler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "77:2"
      },
      "file": "src/task_scheduler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1816:335"
      },
      "file": "src/task_scheduler.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1816:335"
      },
      "file": "src/task_scheduler.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Teacher-escalation loop for self-hosted models in agent mode.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/teacher_escalation.py",
      "id": "teacher_escalation_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "is_self_hosted, evaluate_turn_regex, escalate_and_learn, maybe_escalate, run_teacher_inline",
        "summary": "Teacher-escalation loop for self-hosted models in agent mode."
      },
      "file": "src/teacher_escalation.py",
      "id": "teacher_escalation"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_call_teacher, _extract_skill_json, _format_trace",
        "module_kind": "hmmm",
        "module_name": "teacher_escalation",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "is_self_hosted, evaluate_turn_regex, escalate_and_learn, maybe_escalate, run_teacher_inline",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Teacher-escalation loop for self-hosted models in agent mode.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/teacher_escalation.py",
      "id": "teacher_escalation"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "101:8"
      },
      "file": "src/teacher_escalation.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "101:8"
      },
      "file": "src/teacher_escalation.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "19:5"
      },
      "file": "src/teacher_escalation.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "19:5"
      },
      "file": "src/teacher_escalation.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "465:153"
      },
      "file": "src/teacher_escalation.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "465:153"
      },
      "file": "src/teacher_escalation.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Text-cleanup helpers shared across LLM-output paths.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/text_helpers.py",
      "id": "text_helpers_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "normalize_thinking_markup, strip_think, strip_thinking",
        "summary": "Text-cleanup helpers shared across LLM-output paths."
      },
      "file": "src/text_helpers.py",
      "id": "text_helpers"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_strip_reasoning_prose",
        "module_kind": "hmmm",
        "module_name": "text_helpers",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "normalize_thinking_markup, strip_think, strip_thinking",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Text-cleanup helpers shared across LLM-output paths.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/text_helpers.py",
      "id": "text_helpers"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "42:5"
      },
      "file": "src/text_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "42:5"
      },
      "file": "src/text_helpers.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:3"
      },
      "file": "src/text_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:3"
      },
      "file": "src/text_helpers.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "93:91"
      },
      "file": "src/text_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "93:91"
      },
      "file": "src/text_helpers.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Extended TLS trust store for private-CA LLM providers.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tls_overrides.py",
      "id": "tls_overrides_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "llm_verify",
        "summary": "Extended TLS trust store for private-CA LLM providers."
      },
      "file": "src/tls_overrides.py",
      "id": "tls_overrides"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_build_ssl_context",
        "module_kind": "hmmm",
        "module_name": "tls_overrides",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "llm_verify",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Extended TLS trust store for private-CA LLM providers.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tls_overrides.py",
      "id": "tls_overrides"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:2"
      },
      "file": "src/tls_overrides.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "11:2"
      },
      "file": "src/tls_overrides.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/tls_overrides.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/tls_overrides.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "34:74"
      },
      "file": "src/tls_overrides.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "34:74"
      },
      "file": "src/tls_overrides.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "tool_execution.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_execution.py",
      "id": "tool_execution_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "get_mcp_manager, execute_tool_block, format_tool_result",
        "summary": "tool_execution.py"
      },
      "file": "src/tool_execution.py",
      "id": "tool_execution"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_unified_diff, _do_edit_file, _is_sensitive_path, _tool_path_roots, _resolve_tool_path, _resolve_tool_path_in_workspace, _resolve_search_root, _truncate, _run_subprocess_streaming, _owner_is_admin, _parse_generate_image, _parse_manage_memory, _parse_write_file, _build_mcp_args, _call_mcp_tool, _promote_image_fields, _split_bg_marker, _direct_fallback",
        "module_kind": "hmmm",
        "module_name": "tool_execution",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "get_mcp_manager, execute_tool_block, format_tool_result",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "tool_execution.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_execution.py",
      "id": "tool_execution"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "403:24"
      },
      "file": "src/tool_execution.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "403:24"
      },
      "file": "src/tool_execution.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "27:3"
      },
      "file": "src/tool_execution.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "27:3"
      },
      "file": "src/tool_execution.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1184:266"
      },
      "file": "src/tool_execution.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1184:266"
      },
      "file": "src/tool_execution.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "tool_implementations.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_implementations.py",
      "id": "tool_implementations_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "get_mcp_manager, set_active_document, set_active_model, get_active_document, clear_active_document, do_create_document, do_update_document, parse_edit_blocks, do_edit_document, parse_suggest_blocks, do_suggest_document, do_search_chats, do_manage_skills, do_manage_tasks, do_manage_endpoints, do_manage_mcp, do_manage_webhooks, do_manage_tokens, do_manage_documents, do_manage_settings, do_api_call, do_manage_notes, do_manage_calendar, do_app_api, do_download_model, do_serve_model, do_list_served_models, do_stop_served_model, do_tail_serve_output, do_list_downloads, do_cancel_download, do_search_hf_models, do_adopt_served_model, do_list_cookbook_servers, do_list_serve_presets, do_serve_preset, do_list_cached_models, do_edit_image, do_manage_research, do_trigger_research, do_resolve_contact, do_manage_contact, do_vault_search, do_vault_get, do_vault_unlock",
        "summary": "tool_implementations.py"
      },
      "file": "src/tool_implementations.py",
      "id": "tool_implementations"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_truncate, _parse_tool_args, _owned_document_query, _get_owned_document, _most_recent_owned_document, _sniff_doc_language, _looks_like_email_document, _coerce_email_document_content, _skill_dump, _internal_headers, _cookbook_servers, _resolve_cookbook_host, _cookbook_env_for_host, _cookbook_register_task, _cookbook_apply_retry_suggestion, _scan_running_model_processes, _cookbook_kill_session, _load_vault_config, _run_bw",
        "module_kind": "hmmm",
        "module_name": "tool_implementations",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "get_mcp_manager, set_active_document, set_active_model, get_active_document, clear_active_document, do_create_document, do_update_document, parse_edit_blocks, do_edit_document, parse_suggest_blocks, do_suggest_document, do_search_chats, do_manage_skills, do_manage_tasks, do_manage_endpoints, do_manage_mcp, do_manage_webhooks, do_manage_tokens, do_manage_documents, do_manage_settings, do_api_call, do_manage_notes, do_manage_calendar, do_app_api, do_download_model, do_serve_model, do_list_served_models, do_stop_served_model, do_tail_serve_output, do_list_downloads, do_cancel_download, do_search_hf_models, do_adopt_served_model, do_list_cookbook_servers, do_list_serve_presets, do_serve_preset, do_list_cached_models, do_edit_image, do_manage_research, do_trigger_research, do_resolve_contact, do_manage_contact, do_vault_search, do_vault_get, do_vault_unlock",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "tool_implementations.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_implementations.py",
      "id": "tool_implementations"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1387:75"
      },
      "file": "src/tool_implementations.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "1387:75"
      },
      "file": "src/tool_implementations.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "113:45"
      },
      "file": "src/tool_implementations.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "113:45"
      },
      "file": "src/tool_implementations.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3512:559"
      },
      "file": "src/tool_implementations.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "3512:559"
      },
      "file": "src/tool_implementations.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "RAG-based tool selection for agent mode.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_index.py",
      "id": "tool_index_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "ToolIndex, get_tool_index",
        "summary": "RAG-based tool selection for agent mode."
      },
      "file": "src/tool_index.py",
      "id": "tool_index"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "tool_index",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "ToolIndex, get_tool_index",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "RAG-based tool selection for agent mode.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_index.py",
      "id": "tool_index"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "88:9"
      },
      "file": "src/tool_index.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "88:9"
      },
      "file": "src/tool_index.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:2"
      },
      "file": "src/tool_index.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "8:2"
      },
      "file": "src/tool_index.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "372:133"
      },
      "file": "src/tool_index.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "372:133"
      },
      "file": "src/tool_index.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "tool_parsing.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_parsing.py",
      "id": "tool_parsing_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "parse_tool_blocks, strip_tool_blocks",
        "summary": "tool_parsing.py"
      },
      "file": "src/tool_parsing.py",
      "id": "tool_parsing"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_normalize_dsml, _parse_tool_call_block, _parse_xml_invoke, _parse_tool_code_block",
        "module_kind": "hmmm",
        "module_name": "tool_parsing",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "parse_tool_blocks, strip_tool_blocks",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "tool_parsing.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_parsing.py",
      "id": "tool_parsing"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "85:6"
      },
      "file": "src/tool_parsing.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "85:6"
      },
      "file": "src/tool_parsing.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:2"
      },
      "file": "src/tool_parsing.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "7:2"
      },
      "file": "src/tool_parsing.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "267:133"
      },
      "file": "src/tool_parsing.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "267:133"
      },
      "file": "src/tool_parsing.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "tool_schemas.py",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_schemas.py",
      "id": "tool_schemas_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "function_call_to_tool_block",
        "summary": "tool_schemas.py"
      },
      "file": "src/tool_schemas.py",
      "id": "tool_schemas"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "tool_schemas",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "function_call_to_tool_block",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "tool_schemas.py",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_schemas.py",
      "id": "tool_schemas"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "78:1"
      },
      "file": "src/tool_schemas.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "78:1"
      },
      "file": "src/tool_schemas.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/tool_schemas.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "5:1"
      },
      "file": "src/tool_schemas.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1327:63"
      },
      "file": "src/tool_schemas.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1327:63"
      },
      "file": "src/tool_schemas.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Server-side tool safety policy.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_security.py",
      "id": "tool_security_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "plan_mode_disabled_tools, is_public_blocked_tool, owner_is_admin_or_single_user, blocked_tools_for_owner",
        "summary": "Server-side tool safety policy."
      },
      "file": "src/tool_security.py",
      "id": "tool_security"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "tool_security",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "plan_mode_disabled_tools, is_public_blocked_tool, owner_is_admin_or_single_user, blocked_tools_for_owner",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Server-side tool safety policy.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/tool_security.py",
      "id": "tool_security"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "13:4"
      },
      "file": "src/tool_security.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "13:4"
      },
      "file": "src/tool_security.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:4"
      },
      "file": "src/tool_security.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:4"
      },
      "file": "src/tool_security.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "110:83"
      },
      "file": "src/tool_security.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "110:83"
      },
      "file": "src/tool_security.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Topic analysis for conversations \u2014 deduplicated from app.py.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/topic_analyzer.py",
      "id": "topic_analyzer_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "analyze_topics",
        "summary": "Topic analysis for conversations \u2014 deduplicated from app.py."
      },
      "file": "src/topic_analyzer.py",
      "id": "topic_analyzer"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "topic_analyzer",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "analyze_topics",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Topic analysis for conversations \u2014 deduplicated from app.py.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/topic_analyzer.py",
      "id": "topic_analyzer"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "22:1"
      },
      "file": "src/topic_analyzer.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "22:1"
      },
      "file": "src/topic_analyzer.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:1"
      },
      "file": "src/topic_analyzer.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "2:1"
      },
      "file": "src/topic_analyzer.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "70:52"
      },
      "file": "src/topic_analyzer.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "70:52"
      },
      "file": "src/topic_analyzer.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/upload_handler.py",
      "id": "upload_handler_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "secure_filename, is_valid_upload_id, count_recent_uploads, UploadHandler",
        "summary": "hmmm"
      },
      "file": "src/upload_handler.py",
      "id": "upload_handler"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_build_upload_id",
        "module_kind": "hmmm",
        "module_name": "upload_handler",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "secure_filename, is_valid_upload_id, count_recent_uploads, UploadHandler",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "hmmm",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/upload_handler.py",
      "id": "upload_handler"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "179:25"
      },
      "file": "src/upload_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "179:25"
      },
      "file": "src/upload_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "17:4"
      },
      "file": "src/upload_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "17:4"
      },
      "file": "src/upload_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "481:127"
      },
      "file": "src/upload_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "481:127"
      },
      "file": "src/upload_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Small helpers for route-local upload size caps.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/upload_limits.py",
      "id": "upload_limits_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "format_byte_limit, read_upload_limited",
        "summary": "Small helpers for route-local upload size caps."
      },
      "file": "src/upload_limits.py",
      "id": "upload_limits"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "none",
        "module_kind": "hmmm",
        "module_name": "upload_limits",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "format_byte_limit, read_upload_limited",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Small helpers for route-local upload size caps.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/upload_limits.py",
      "id": "upload_limits"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:2"
      },
      "file": "src/upload_limits.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "4:2"
      },
      "file": "src/upload_limits.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:2"
      },
      "file": "src/upload_limits.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "1:2"
      },
      "file": "src/upload_limits.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "15:34"
      },
      "file": "src/upload_limits.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "15:34"
      },
      "file": "src/upload_limits.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Outbound URL safety checks (SSRF hardening).",
        "user_data_boundary": "hmmm"
      },
      "file": "src/url_safety.py",
      "id": "url_safety_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "check_outbound_url",
        "summary": "Outbound URL safety checks (SSRF hardening)."
      },
      "file": "src/url_safety.py",
      "id": "url_safety"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_default_resolver, _classify",
        "module_kind": "hmmm",
        "module_name": "url_safety",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "check_outbound_url",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Outbound URL safety checks (SSRF hardening).",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/url_safety.py",
      "id": "url_safety"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "10:3"
      },
      "file": "src/url_safety.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "10:3"
      },
      "file": "src/url_safety.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/url_safety.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:1"
      },
      "file": "src/url_safety.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "52:54"
      },
      "file": "src/url_safety.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "52:54"
      },
      "file": "src/url_safety.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "URL validation helpers for server-side outbound requests.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/url_security.py",
      "id": "url_security_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "is_public_http_url, validate_public_http_url",
        "summary": "URL validation helpers for server-side outbound requests."
      },
      "file": "src/url_security.py",
      "id": "url_security"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_resolve_hostname_ips, _blocked_ip, _host_resolves_publicly",
        "module_kind": "hmmm",
        "module_name": "url_security",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "is_public_http_url, validate_public_http_url",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "URL validation helpers for server-side outbound requests.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/url_security.py",
      "id": "url_security"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "26:5"
      },
      "file": "src/url_security.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "26:5"
      },
      "file": "src/url_security.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "src/url_security.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "4:2"
      },
      "file": "src/url_security.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "70:39"
      },
      "file": "src/url_security.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "70:39"
      },
      "file": "src/url_security.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Per-request user-local time helpers.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/user_time.py",
      "id": "user_time_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "set_user_tz_offset, get_user_tz_offset, set_user_tz_name, get_user_tz_name, clear_user_time_context, format_utc_offset, user_timezone, now_user_local, timezone_label, current_datetime_prompt",
        "summary": "Per-request user-local time helpers."
      },
      "file": "src/user_time.py",
      "id": "user_time"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_date_label, _clock_label",
        "module_kind": "hmmm",
        "module_name": "user_time",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "set_user_tz_offset, get_user_tz_offset, set_user_tz_name, get_user_tz_name, clear_user_time_context, format_utc_offset, user_timezone, now_user_local, timezone_label, current_datetime_prompt",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Per-request user-local time helpers.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/user_time.py",
      "id": "user_time"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "39:12"
      },
      "file": "src/user_time.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "39:12"
      },
      "file": "src/user_time.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:10"
      },
      "file": "src/user_time.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "6:10"
      },
      "file": "src/user_time.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "94:46"
      },
      "file": "src/user_time.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "94:46"
      },
      "file": "src/user_time.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Generate a self-contained, styled HTML page from deep research results.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/visual_report.py",
      "id": "visual_report_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "generate_visual_report, json_dumps_str",
        "summary": "Generate a self-contained, styled HTML page from deep research results."
      },
      "file": "src/visual_report.py",
      "id": "visual_report"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_autolink_urls, _md_to_html, _extract_headings, _apply_heading_ids, _inject_images, _category_css, _extract_report_title, _is_icon_or_logo_url, _json_for_script",
        "module_kind": "hmmm",
        "module_name": "visual_report",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "generate_visual_report, json_dumps_str",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Generate a self-contained, styled HTML page from deep research results.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/visual_report.py",
      "id": "visual_report"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "451:13"
      },
      "file": "src/visual_report.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "451:13"
      },
      "file": "src/visual_report.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:2"
      },
      "file": "src/visual_report.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "11:2"
      },
      "file": "src/visual_report.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1495:324"
      },
      "file": "src/visual_report.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "1495:324"
      },
      "file": "src/visual_report.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Outgoing webhook manager \u2014 fires HTTP POSTs when events happen.",
        "user_data_boundary": "hmmm"
      },
      "file": "src/webhook_manager.py",
      "id": "webhook_manager_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "validate_webhook_url, validate_events, sanitize_error, WebhookManager",
        "summary": "Outgoing webhook manager \u2014 fires HTTP POSTs when events happen."
      },
      "file": "src/webhook_manager.py",
      "id": "webhook_manager"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_utcnow, _ip_is_private, _resolve_hostname_ips, _is_private_url",
        "module_kind": "hmmm",
        "module_name": "webhook_manager",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "validate_webhook_url, validate_events, sanitize_error, WebhookManager",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "Outgoing webhook manager \u2014 fires HTTP POSTs when events happen.",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/webhook_manager.py",
      "id": "webhook_manager"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "65:16"
      },
      "file": "src/webhook_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "65:16"
      },
      "file": "src/webhook_manager.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:4"
      },
      "file": "src/webhook_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "13:4"
      },
      "file": "src/webhook_manager.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "182:60"
      },
      "file": "src/webhook_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "182:60"
      },
      "file": "src/webhook_manager.py",
      "id": "loc_comments"
    },
    {
      "block": "BOUNDARIES",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "YouTube handling \u2014 transcript extraction, comment fetching (yt-dlp),",
        "user_data_boundary": "hmmm"
      },
      "file": "src/youtube_handler.py",
      "id": "youtube_handler_boundaries"
    },
    {
      "block": "CAPABILITIES",
      "fields": {
        "exposes": "init_youtube, is_youtube_url, extract_youtube_id, extract_transcript_async, format_transcript_for_context, fetch_youtube_comments, format_comments_for_context",
        "summary": "YouTube handling \u2014 transcript extraction, comment fetching (yt-dlp),"
      },
      "file": "src/youtube_handler.py",
      "id": "youtube_handler"
    },
    {
      "block": "MODULE_BUILD",
      "fields": {
        "admin_only": "hmmm",
        "auth_boundary": "hmmm",
        "internal_surface": "_find_ytdlp",
        "module_kind": "hmmm",
        "module_name": "youtube_handler",
        "network_boundary": "hmmm",
        "owner": "hmmm",
        "public_surface": "init_youtube, is_youtube_url, extract_youtube_id, extract_transcript_async, format_transcript_for_context, fetch_youtube_comments, format_comments_for_context",
        "rollback": "hmmm",
        "rollout": "hmmm",
        "storage_boundary": "hmmm",
        "summary": "YouTube handling \u2014 transcript extraction, comment fetching (yt-dlp),",
        "tests": "hmmm",
        "user_data_boundary": "hmmm"
      },
      "file": "src/youtube_handler.py",
      "id": "youtube_handler"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "56:8"
      },
      "file": "src/youtube_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_calls_definitions",
        "summary": "call sites to definitions",
        "value": "56:8"
      },
      "file": "src/youtube_handler.py",
      "id": "calls_definitions"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:7"
      },
      "file": "src/youtube_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_imports_exports",
        "summary": "import statements to public exports",
        "value": "9:7"
      },
      "file": "src/youtube_handler.py",
      "id": "imports_exports"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "197:68"
      },
      "file": "src/youtube_handler.py",
      "id": "loc_comments"
    },
    {
      "block": "RATIOS",
      "fields": {
        "basis": "ratios_runner.compute_loc_comments",
        "summary": "lines of code to lines commented",
        "value": "197:68"
      },
      "file": "src/youtube_handler.py",
      "id": "loc_comments"
    }
  ],
  "edges": [
    {
      "from": "boundaries_runner_boundaries",
      "kind": "owns",
      "source_block": "BOUNDARIES",
      "source_id": "boundaries_runner_boundaries",
      "to": "a0p maintainer"
    },
    {
      "from": "capabilities_runner_boundaries",
      "kind": "owns",
      "source_block": "BOUNDARIES",
      "source_id": "capabilities_runner_boundaries",
      "to": "a0p maintainer"
    },
    {
      "from": "module_build_runner_boundaries",
      "kind": "owns",
      "source_block": "BOUNDARIES",
      "source_id": "module_build_runner_boundaries",
      "to": "a0p maintainer"
    },
    {
      "from": "msdmd_parser_boundaries",
      "kind": "owns",
      "source_block": "BOUNDARIES",
      "source_id": "msdmd_parser_boundaries",
      "to": "a0p maintainer"
    },
    {
      "from": "ratios_runner_boundaries",
      "kind": "owns",
      "source_block": "BOUNDARIES",
      "source_id": "ratios_runner_boundaries",
      "to": "a0p maintainer"
    },
    {
      "from": "a0p_skills_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "a0p_skills_pkg",
      "to": "boundaries_runner"
    },
    {
      "from": "a0p_skills_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "a0p_skills_pkg",
      "to": "capabilities_runner"
    },
    {
      "from": "a0p_skills_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "a0p_skills_pkg",
      "to": "module_build_runner"
    },
    {
      "from": "a0p_skills_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "a0p_skills_pkg",
      "to": "msdmd_refactor"
    },
    {
      "from": "a0p_skills_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "a0p_skills_pkg",
      "to": "ratios_runner"
    },
    {
      "from": "action_intents",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "action_intents",
      "to": "ToolIntent"
    },
    {
      "from": "action_intents",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "action_intents",
      "to": "classify_tool_intent"
    },
    {
      "from": "action_intents",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "action_intents",
      "to": "message_needs_tools"
    },
    {
      "from": "add_hwfit_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "add_hwfit_models",
      "to": "main"
    },
    {
      "from": "admin_wipe_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "admin_wipe_routes",
      "to": "setup_admin_wipe_routes"
    },
    {
      "from": "agent_loop",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_loop",
      "to": "build_active_plan_note"
    },
    {
      "from": "agent_loop",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_loop",
      "to": "get_builtin_overrides"
    },
    {
      "from": "agent_loop",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_loop",
      "to": "stream_agent_loop"
    },
    {
      "from": "agent_runs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_runs",
      "to": "get_status"
    },
    {
      "from": "agent_runs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_runs",
      "to": "is_active"
    },
    {
      "from": "agent_runs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_runs",
      "to": "start"
    },
    {
      "from": "agent_runs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_runs",
      "to": "stop"
    },
    {
      "from": "agent_runs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_runs",
      "to": "subscribe"
    },
    {
      "from": "agent_tools",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_tools",
      "to": "get_mcp_manager"
    },
    {
      "from": "agent_tools",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "agent_tools",
      "to": "set_mcp_manager"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "dispatch_ai_tool"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_ask_teacher"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_chat_with_model"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_create_session"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_generate_image"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_list_models"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_list_sessions"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_manage_memory"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_manage_rag"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_manage_session"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_pipeline"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_second_opinion"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_send_to_session"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "do_ui_control"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "get_session_manager"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "set_memory_manager"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "set_rag_manager"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "set_session_manager"
    },
    {
      "from": "ai_interaction",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ai_interaction",
      "to": "stream_ai_tool"
    },
    {
      "from": "analytics",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "analytics",
      "to": "NetworkError"
    },
    {
      "from": "analytics",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "analytics",
      "to": "ParseError"
    },
    {
      "from": "analytics",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "analytics",
      "to": "RateLimitError"
    },
    {
      "from": "analytics",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "analytics",
      "to": "SearchEngineError"
    },
    {
      "from": "analytics",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "analytics",
      "to": "get_search_stats"
    },
    {
      "from": "analytics",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "analytics",
      "to": "none"
    },
    {
      "from": "api_key_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "api_key_manager",
      "to": "APIKeyManager"
    },
    {
      "from": "api_token_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "api_token_routes",
      "to": "setup_api_token_routes"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "get_version"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "health_check"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "invalid_file_upload_handler"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "llm_service_error_handler"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "readiness_check"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "register_static_mime_types"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "runtime_info"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_backgrounds"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_calendar"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_cookbook"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_email"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_gallery"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_generated_image"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_index"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_library"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_login"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_memory"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_notes"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "serve_tasks"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "session_not_found_handler"
    },
    {
      "from": "app",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app",
      "to": "web_search_error_handler"
    },
    {
      "from": "app_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app_helpers",
      "to": "abs_join"
    },
    {
      "from": "app_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app_helpers",
      "to": "file_to_data_url"
    },
    {
      "from": "app_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app_helpers",
      "to": "inside_base_dir"
    },
    {
      "from": "app_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app_helpers",
      "to": "read_if_exists"
    },
    {
      "from": "app_initializer",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app_initializer",
      "to": "create_directories"
    },
    {
      "from": "app_initializer",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "app_initializer",
      "to": "initialize_managers"
    },
    {
      "from": "assistant_log",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "assistant_log",
      "to": "log_to_assistant"
    },
    {
      "from": "assistant_log",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "assistant_log",
      "to": "set_session_manager"
    },
    {
      "from": "assistant_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "assistant_routes",
      "to": "AssistantSettingsUpdate"
    },
    {
      "from": "assistant_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "assistant_routes",
      "to": "CheckInUpdate"
    },
    {
      "from": "assistant_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "assistant_routes",
      "to": "setup_assistant_routes"
    },
    {
      "from": "atomic_io",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "atomic_io",
      "to": "atomic_write_json"
    },
    {
      "from": "atomic_io",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "atomic_io",
      "to": "atomic_write_text"
    },
    {
      "from": "auth",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth",
      "to": "AuthManager"
    },
    {
      "from": "auth_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_helpers",
      "to": "effective_user"
    },
    {
      "from": "auth_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_helpers",
      "to": "get_current_user"
    },
    {
      "from": "auth_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_helpers",
      "to": "owner_filter"
    },
    {
      "from": "auth_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_helpers",
      "to": "require_privilege"
    },
    {
      "from": "auth_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_helpers",
      "to": "require_user"
    },
    {
      "from": "auth_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_routes",
      "to": "ChangePasswordRequest"
    },
    {
      "from": "auth_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_routes",
      "to": "CreateUserRequest"
    },
    {
      "from": "auth_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_routes",
      "to": "DeleteUserRequest"
    },
    {
      "from": "auth_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_routes",
      "to": "LoginRequest"
    },
    {
      "from": "auth_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_routes",
      "to": "RenameUserRequest"
    },
    {
      "from": "auth_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_routes",
      "to": "SetOpenRegistrationRequest"
    },
    {
      "from": "auth_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_routes",
      "to": "SetupRequest"
    },
    {
      "from": "auth_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_routes",
      "to": "SignupRequest"
    },
    {
      "from": "auth_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "auth_routes",
      "to": "setup_auth_routes"
    },
    {
      "from": "backup_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "backup_routes",
      "to": "setup_backup_routes"
    },
    {
      "from": "bg_jobs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "bg_jobs",
      "to": "get"
    },
    {
      "from": "bg_jobs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "bg_jobs",
      "to": "launch"
    },
    {
      "from": "bg_jobs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "bg_jobs",
      "to": "list_for_session"
    },
    {
      "from": "bg_jobs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "bg_jobs",
      "to": "mark_followed_up"
    },
    {
      "from": "bg_jobs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "bg_jobs",
      "to": "pending_followups"
    },
    {
      "from": "bg_jobs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "bg_jobs",
      "to": "refresh"
    },
    {
      "from": "bg_jobs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "bg_jobs",
      "to": "result_text"
    },
    {
      "from": "bg_monitor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "bg_monitor",
      "to": "start_bg_monitor"
    },
    {
      "from": "boundaries_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "boundaries_runner",
      "to": "REQUIRED_FIELDS"
    },
    {
      "from": "boundaries_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "boundaries_runner",
      "to": "run"
    },
    {
      "from": "boundaries_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "boundaries_runner",
      "to": "summary"
    },
    {
      "from": "boundaries_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "boundaries_runner",
      "to": "validate_entry"
    },
    {
      "from": "boundaries_runner",
      "kind": "owns",
      "source_block": "CAPABILITIES",
      "source_id": "boundaries_runner",
      "to": "a0p maintainer"
    },
    {
      "from": "boundaries_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "boundaries_runner",
      "to": "auth:none"
    },
    {
      "from": "boundaries_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "boundaries_runner",
      "to": "network:none"
    },
    {
      "from": "boundaries_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "boundaries_runner",
      "to": "storage:read"
    },
    {
      "from": "boundaries_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "boundaries_runner",
      "to": "user_data:none"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "TaskDeferred"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "TaskNoop"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_audit_skills"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_check_email_urgency"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_classify_events"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_consolidate_memory"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_cookbook_serve"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_daily_brief"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_draft_email_replies"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_extract_email_events"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_learn_sender_signatures"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_ping_events"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_ping_notes"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_run_local"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_run_script"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_ssh_command"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_summarize_emails"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_test_skills"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_tidy_calendar"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_tidy_documents"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_tidy_research"
    },
    {
      "from": "builtin_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_actions",
      "to": "action_tidy_sessions"
    },
    {
      "from": "builtin_mcp",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "builtin_mcp",
      "to": "register_builtin_servers"
    },
    {
      "from": "cache",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cache",
      "to": "cleanup_cache"
    },
    {
      "from": "cache",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cache",
      "to": "generate_cache_key"
    },
    {
      "from": "cache",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cache",
      "to": "none"
    },
    {
      "from": "caldav_sync",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "caldav_sync",
      "to": "sync_caldav"
    },
    {
      "from": "caldav_sync",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "caldav_sync",
      "to": "validate_caldav_url"
    },
    {
      "from": "caldav_writeback",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "caldav_writeback",
      "to": "build_event_ical"
    },
    {
      "from": "caldav_writeback",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "caldav_writeback",
      "to": "find_remote_calendar"
    },
    {
      "from": "caldav_writeback",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "caldav_writeback",
      "to": "push_event"
    },
    {
      "from": "caldav_writeback",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "caldav_writeback",
      "to": "writeback_event"
    },
    {
      "from": "calendar_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "calendar_routes",
      "to": "EventCreate"
    },
    {
      "from": "calendar_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "calendar_routes",
      "to": "EventUpdate"
    },
    {
      "from": "calendar_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "calendar_routes",
      "to": "parse_due_for_user"
    },
    {
      "from": "calendar_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "calendar_routes",
      "to": "setup_calendar_routes"
    },
    {
      "from": "capabilities_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "capabilities_runner",
      "to": "REQUIRED_FIELDS"
    },
    {
      "from": "capabilities_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "capabilities_runner",
      "to": "run"
    },
    {
      "from": "capabilities_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "capabilities_runner",
      "to": "summary"
    },
    {
      "from": "capabilities_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "capabilities_runner",
      "to": "validate_entry"
    },
    {
      "from": "capabilities_runner",
      "kind": "owns",
      "source_block": "CAPABILITIES",
      "source_id": "capabilities_runner",
      "to": "a0p maintainer"
    },
    {
      "from": "capabilities_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "capabilities_runner",
      "to": "auth:none"
    },
    {
      "from": "capabilities_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "capabilities_runner",
      "to": "network:none"
    },
    {
      "from": "capabilities_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "capabilities_runner",
      "to": "storage:read"
    },
    {
      "from": "capabilities_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "capabilities_runner",
      "to": "user_data:none"
    },
    {
      "from": "chat_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_handler",
      "to": "ChatHandler"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "ChatContext"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "PreprocessedMessage"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "PresetInfo"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "accumulate_token_usage"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "add_user_message"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "auto_name_session"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "build_chat_context"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "clean_thinking_for_save"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "coerce_message_and_session"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "extract_preset"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "extract_urls"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "fire_message_event"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "is_vision_model"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "lmstudio_supports_vision"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "model_supports_vision"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "needs_auto_name"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "preprocess"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "resolve_session_auth"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "run_post_response_tasks"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "save_assistant_response"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "try_fallback_endpoint"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "validate_file_upload"
    },
    {
      "from": "chat_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_helpers",
      "to": "validate_message"
    },
    {
      "from": "chat_processor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_processor",
      "to": "ChatProcessor"
    },
    {
      "from": "chat_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chat_routes",
      "to": "setup_chat_routes"
    },
    {
      "from": "chroma_client",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chroma_client",
      "to": "get_chroma_client"
    },
    {
      "from": "chroma_client",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "chroma_client",
      "to": "reset_client"
    },
    {
      "from": "claim_ownerless",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "claim_ownerless",
      "to": "claim_json_entries"
    },
    {
      "from": "claim_ownerless",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "claim_ownerless",
      "to": "main"
    },
    {
      "from": "cleanup_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cleanup_routes",
      "to": "setup_cleanup_routes"
    },
    {
      "from": "cleanup_service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cleanup_service",
      "to": "CleanupConfig"
    },
    {
      "from": "cleanup_service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cleanup_service",
      "to": "archive_inactive_sessions"
    },
    {
      "from": "cleanup_service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cleanup_service",
      "to": "cleanup_old_sessions"
    },
    {
      "from": "cleanup_service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cleanup_service",
      "to": "cleanup_sessions"
    },
    {
      "from": "cleanup_service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cleanup_service",
      "to": "get_cleanup_preview"
    },
    {
      "from": "cli",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cli",
      "to": "common_parser"
    },
    {
      "from": "cli",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cli",
      "to": "emit"
    },
    {
      "from": "cli",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cli",
      "to": "fail"
    },
    {
      "from": "cli",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cli",
      "to": "quiet_logs"
    },
    {
      "from": "cli",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cli",
      "to": "run"
    },
    {
      "from": "codex_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "codex_routes",
      "to": "setup_claude_routes"
    },
    {
      "from": "codex_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "codex_routes",
      "to": "setup_codex_routes"
    },
    {
      "from": "common",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "common",
      "to": "truncate"
    },
    {
      "from": "companion",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "companion",
      "to": "none"
    },
    {
      "from": "compare_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "compare_routes",
      "to": "RecordVoteRequest"
    },
    {
      "from": "compare_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "compare_routes",
      "to": "setup_compare_routes"
    },
    {
      "from": "config",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "config",
      "to": "AppConfig"
    },
    {
      "from": "config",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "config",
      "to": "DataConfig"
    },
    {
      "from": "config",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "config",
      "to": "LLMConfig"
    },
    {
      "from": "config",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "config",
      "to": "SearchConfig"
    },
    {
      "from": "config",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "config",
      "to": "SecurityConfig"
    },
    {
      "from": "config",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "config",
      "to": "create_directories"
    },
    {
      "from": "config",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "config",
      "to": "validate_config"
    },
    {
      "from": "constants",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "constants",
      "to": "none"
    },
    {
      "from": "constants",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "constants",
      "to": "none"
    },
    {
      "from": "contacts_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "contacts_routes",
      "to": "setup_contacts_routes"
    },
    {
      "from": "content",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "content",
      "to": "extract_key_points"
    },
    {
      "from": "content",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "content",
      "to": "extract_quotes"
    },
    {
      "from": "content",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "content",
      "to": "extract_statistics"
    },
    {
      "from": "content",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "content",
      "to": "fetch_webpage_content"
    },
    {
      "from": "content",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "content",
      "to": "get_tldr"
    },
    {
      "from": "content",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "content",
      "to": "none"
    },
    {
      "from": "context_budget",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "context_budget",
      "to": "compute_input_token_budget"
    },
    {
      "from": "context_compactor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "context_compactor",
      "to": "maybe_compact"
    },
    {
      "from": "context_compactor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "context_compactor",
      "to": "trim_for_context"
    },
    {
      "from": "cookbook_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cookbook_helpers",
      "to": "ModelDownloadRequest"
    },
    {
      "from": "cookbook_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cookbook_helpers",
      "to": "ServeRequest"
    },
    {
      "from": "cookbook_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cookbook_routes",
      "to": "setup_cookbook_routes"
    },
    {
      "from": "cookbook_serve_lifecycle",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "cookbook_serve_lifecycle",
      "to": "cookbook_serve_lifecycle_loop"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "access_token_url"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "apply_request_headers"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "copilot_headers"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "device_code_url"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "enterprise_base"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "fetch_models"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "is_copilot_base"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "normalize_domain"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "poll_access_token"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "request_device_code"
    },
    {
      "from": "copilot",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot",
      "to": "request_flags"
    },
    {
      "from": "copilot_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "copilot_routes",
      "to": "setup_copilot_routes"
    },
    {
      "from": "core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "core",
      "to": "comprehensive_web_search"
    },
    {
      "from": "core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "core",
      "to": "get_search_config"
    },
    {
      "from": "core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "core",
      "to": "invalidate_search_cache"
    },
    {
      "from": "core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "core",
      "to": "none"
    },
    {
      "from": "core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "core",
      "to": "none"
    },
    {
      "from": "core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "core",
      "to": "searxng_search_results"
    },
    {
      "from": "core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "core",
      "to": "update_search_config"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "ApiToken"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "CalendarCal"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "CalendarEvent"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "ChatMessage"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "Comparison"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "CrewMember"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "Document"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "DocumentVersion"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "EditorDraft"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "EmailAccount"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "EncryptedText"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "GalleryAlbum"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "GalleryImage"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "Integration"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "McpServer"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "Memory"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "ModelEndpoint"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "Note"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "ScheduledTask"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "Session"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "Signature"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "TaskRun"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "TimestampMixin"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "UserTool"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "UserToolData"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "Webhook"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "archive_session"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "bulk_insert_messages"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "cleanup_old_sessions"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "get_db"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "get_db_session"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "get_detailed_stats"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "get_session_by_id"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "get_session_mode"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "get_session_stats"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "get_upcoming_events"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "init_db"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "none"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "set_session_mode"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "set_sqlite_pragma"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "update_session_last_accessed"
    },
    {
      "from": "database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "database",
      "to": "utcnow_naive"
    },
    {
      "from": "deep_research",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "deep_research",
      "to": "DeepResearcher"
    },
    {
      "from": "deep_research",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "deep_research",
      "to": "current_date_context"
    },
    {
      "from": "demo_account",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "demo_account",
      "to": "setup"
    },
    {
      "from": "demo_account",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "demo_account",
      "to": "teardown"
    },
    {
      "from": "diagnostics_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diagnostics_routes",
      "to": "setup_diagnostics_routes"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "HarmonizeRequest"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "ImageRequest"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "InpaintRequest"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "generate_image"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "harmonize_image"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "health"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "inpaint_image"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "lifespan"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "list_models"
    },
    {
      "from": "diffusion_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "diffusion_server",
      "to": "load_model"
    },
    {
      "from": "docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "docs",
      "to": "none"
    },
    {
      "from": "document_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "document_actions",
      "to": "run_document_tidy"
    },
    {
      "from": "document_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "document_helpers",
      "to": "DocumentCreate"
    },
    {
      "from": "document_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "document_helpers",
      "to": "DocumentPatch"
    },
    {
      "from": "document_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "document_helpers",
      "to": "DocumentUpdate"
    },
    {
      "from": "document_processor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "document_processor",
      "to": "analyze_image_with_vl"
    },
    {
      "from": "document_processor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "document_processor",
      "to": "analyze_image_with_vl_result"
    },
    {
      "from": "document_processor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "document_processor",
      "to": "build_user_content"
    },
    {
      "from": "document_processor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "document_processor",
      "to": "strip_pdf_content_marker"
    },
    {
      "from": "document_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "document_routes",
      "to": "setup_document_routes"
    },
    {
      "from": "editor_draft_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "editor_draft_routes",
      "to": "DraftCreate"
    },
    {
      "from": "editor_draft_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "editor_draft_routes",
      "to": "DraftUpdate"
    },
    {
      "from": "editor_draft_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "editor_draft_routes",
      "to": "setup_editor_draft_routes"
    },
    {
      "from": "email_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_helpers",
      "to": "ExtractStyleRequest"
    },
    {
      "from": "email_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_helpers",
      "to": "SendEmailRequest"
    },
    {
      "from": "email_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_helpers",
      "to": "attachment_extract_dir"
    },
    {
      "from": "email_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_helpers",
      "to": "require_owner"
    },
    {
      "from": "email_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_helpers",
      "to": "require_user"
    },
    {
      "from": "email_pollers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_pollers",
      "to": "none"
    },
    {
      "from": "email_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_routes",
      "to": "setup_email_routes"
    },
    {
      "from": "email_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_server",
      "to": "call_tool"
    },
    {
      "from": "email_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_server",
      "to": "list_tools"
    },
    {
      "from": "email_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_server",
      "to": "run"
    },
    {
      "from": "email_thread_parser",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "email_thread_parser",
      "to": "parse_thread"
    },
    {
      "from": "embedding_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "embedding_routes",
      "to": "setup_embedding_routes"
    },
    {
      "from": "embeddings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "embeddings",
      "to": "EmbeddingClient"
    },
    {
      "from": "embeddings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "embeddings",
      "to": "FastEmbedClient"
    },
    {
      "from": "embeddings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "embeddings",
      "to": "get_embedding_client"
    },
    {
      "from": "embeddings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "embeddings",
      "to": "reset_http_embed_state"
    },
    {
      "from": "emoji_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "emoji_routes",
      "to": "setup_emoji_routes"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "build_chat_url"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "build_headers"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "build_models_url"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "normalize_base"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "resolve_chat_fallback_candidates"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "resolve_endpoint"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "resolve_endpoint_by_id"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "resolve_url"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "resolve_utility_fallback_candidates"
    },
    {
      "from": "endpoint_resolver",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "endpoint_resolver",
      "to": "resolve_vision_fallback_candidates"
    },
    {
      "from": "event_bus",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "event_bus",
      "to": "fire_event"
    },
    {
      "from": "event_bus",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "event_bus",
      "to": "get_task_scheduler"
    },
    {
      "from": "event_bus",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "event_bus",
      "to": "set_task_scheduler"
    },
    {
      "from": "exceptions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "exceptions",
      "to": "InvalidFileUploadError"
    },
    {
      "from": "exceptions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "exceptions",
      "to": "InvalidFileUploadError"
    },
    {
      "from": "exceptions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "exceptions",
      "to": "LLMServiceError"
    },
    {
      "from": "exceptions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "exceptions",
      "to": "LLMServiceError"
    },
    {
      "from": "exceptions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "exceptions",
      "to": "SessionNotFoundError"
    },
    {
      "from": "exceptions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "exceptions",
      "to": "SessionNotFoundError"
    },
    {
      "from": "exceptions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "exceptions",
      "to": "WebSearchError"
    },
    {
      "from": "exceptions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "exceptions",
      "to": "WebSearchError"
    },
    {
      "from": "faces",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "faces",
      "to": "none"
    },
    {
      "from": "fit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "fit",
      "to": "analyze_model"
    },
    {
      "from": "fit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "fit",
      "to": "rank_models"
    },
    {
      "from": "fix_paths",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "fix_paths",
      "to": "none"
    },
    {
      "from": "font_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "font_routes",
      "to": "setup_font_routes"
    },
    {
      "from": "gallery_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "gallery_helpers",
      "to": "GalleryPatch"
    },
    {
      "from": "gallery_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "gallery_routes",
      "to": "setup_gallery_routes"
    },
    {
      "from": "generated_images",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "generated_images",
      "to": "resolve_generated_image_path"
    },
    {
      "from": "goal_based_extractor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "goal_based_extractor",
      "to": "none"
    },
    {
      "from": "hardware",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "hardware",
      "to": "classify_amd_gfx"
    },
    {
      "from": "hardware",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "hardware",
      "to": "detect_system"
    },
    {
      "from": "hf_download",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "hf_download",
      "to": "PipeTqdm"
    },
    {
      "from": "hf_download",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "hf_download",
      "to": "main"
    },
    {
      "from": "history_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "history_routes",
      "to": "setup_history_routes"
    },
    {
      "from": "hwfit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "hwfit",
      "to": "none"
    },
    {
      "from": "hwfit_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "hwfit_routes",
      "to": "setup_hwfit_routes"
    },
    {
      "from": "image_gen_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "image_gen_server",
      "to": "call_tool"
    },
    {
      "from": "image_gen_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "image_gen_server",
      "to": "list_tools"
    },
    {
      "from": "image_gen_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "image_gen_server",
      "to": "run"
    },
    {
      "from": "image_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "image_models",
      "to": "get_image_models"
    },
    {
      "from": "image_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "image_models",
      "to": "rank_image_models"
    },
    {
      "from": "index_documents",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "index_documents",
      "to": "main"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "add_integration"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "delete_integration"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "execute_api_call"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "get_integration"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "get_integrations_prompt"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "load_integrations"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "mask_integration_secret"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "migrate_from_settings"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "save_integrations"
    },
    {
      "from": "integrations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "integrations",
      "to": "update_integration"
    },
    {
      "from": "interdependent_lib_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "interdependent_lib_pkg",
      "to": "none"
    },
    {
      "from": "lib",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "lib",
      "to": "none"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "LLMConfig"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "list_model_ids"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "llm_call"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "llm_call_async"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "llm_call_async_with_fallback"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "llm_call_with_fallback"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "normalize_model_id"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "note_model_activity"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "seconds_since_model_activity"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "stream_llm"
    },
    {
      "from": "llm_core",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "llm_core",
      "to": "stream_llm_with_fallback"
    },
    {
      "from": "markitdown_runtime",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "markitdown_runtime",
      "to": "convert_to_markdown"
    },
    {
      "from": "markitdown_runtime",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "markitdown_runtime",
      "to": "is_markitdown_format"
    },
    {
      "from": "markitdown_runtime",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "markitdown_runtime",
      "to": "load_markitdown"
    },
    {
      "from": "mcp_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_manager",
      "to": "McpManager"
    },
    {
      "from": "mcp_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_manager",
      "to": "mcp_tool_is_readonly"
    },
    {
      "from": "mcp_oauth",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_oauth",
      "to": "DbTokenStorage"
    },
    {
      "from": "mcp_oauth",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_oauth",
      "to": "build_provider"
    },
    {
      "from": "mcp_oauth",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_oauth",
      "to": "clear_auth_url"
    },
    {
      "from": "mcp_oauth",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_oauth",
      "to": "pop_auth_url"
    },
    {
      "from": "mcp_oauth",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_oauth",
      "to": "register_pending"
    },
    {
      "from": "mcp_oauth",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_oauth",
      "to": "resolve_pending"
    },
    {
      "from": "mcp_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_routes",
      "to": "setup_mcp_routes"
    },
    {
      "from": "mcp_servers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "mcp_servers",
      "to": "none"
    },
    {
      "from": "memory",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory",
      "to": "MemoryManager"
    },
    {
      "from": "memory",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory",
      "to": "get_text_similarity"
    },
    {
      "from": "memory",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory",
      "to": "none"
    },
    {
      "from": "memory",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory",
      "to": "none"
    },
    {
      "from": "memory",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory",
      "to": "tokenize"
    },
    {
      "from": "memory_extractor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_extractor",
      "to": "audit_memories"
    },
    {
      "from": "memory_extractor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_extractor",
      "to": "extract_and_store"
    },
    {
      "from": "memory_provider",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_provider",
      "to": "MemoryProvider"
    },
    {
      "from": "memory_provider",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_provider",
      "to": "MemoryProviderRegistry"
    },
    {
      "from": "memory_provider",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_provider",
      "to": "MemoryRecord"
    },
    {
      "from": "memory_provider",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_provider",
      "to": "MemorySearchHit"
    },
    {
      "from": "memory_provider",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_provider",
      "to": "NativeMemoryProvider"
    },
    {
      "from": "memory_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_routes",
      "to": "setup_memory_routes"
    },
    {
      "from": "memory_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_server",
      "to": "call_tool"
    },
    {
      "from": "memory_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_server",
      "to": "list_tools"
    },
    {
      "from": "memory_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_server",
      "to": "run"
    },
    {
      "from": "memory_vector",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_vector",
      "to": "MemoryVectorStore"
    },
    {
      "from": "memory_vector",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "memory_vector",
      "to": "none"
    },
    {
      "from": "middleware",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "middleware",
      "to": "SecurityHeadersMiddleware"
    },
    {
      "from": "middleware",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "middleware",
      "to": "require_admin"
    },
    {
      "from": "migrate_faiss_to_chroma",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "migrate_faiss_to_chroma",
      "to": "migrate_memories"
    },
    {
      "from": "migrate_faiss_to_chroma",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "migrate_faiss_to_chroma",
      "to": "migrate_rag"
    },
    {
      "from": "model_context",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "model_context",
      "to": "estimate_tokens"
    },
    {
      "from": "model_context",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "model_context",
      "to": "get_context_length"
    },
    {
      "from": "model_discovery",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "model_discovery",
      "to": "ModelDiscovery"
    },
    {
      "from": "model_discovery",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "model_discovery",
      "to": "discover_tailscale_hosts"
    },
    {
      "from": "model_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "model_routes",
      "to": "setup_model_routes"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "ChatMessage"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "Session"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "best_quant_for_budget"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "estimate_memory_gb"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "get_models"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "infer_quantization_from_name"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "infer_use_case"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "is_prequantized"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "model_catalog_path"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "params_b"
    },
    {
      "from": "models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "models",
      "to": "set_session_manager"
    },
    {
      "from": "module_build_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "BOUNDARY_FIELDS"
    },
    {
      "from": "module_build_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "REQUIRED_FIELDS"
    },
    {
      "from": "module_build_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "run"
    },
    {
      "from": "module_build_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "summary"
    },
    {
      "from": "module_build_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "validate_entry"
    },
    {
      "from": "module_build_runner",
      "kind": "owns",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "a0p maintainer"
    },
    {
      "from": "module_build_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "auth:none"
    },
    {
      "from": "module_build_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "network:none"
    },
    {
      "from": "module_build_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "storage:read"
    },
    {
      "from": "module_build_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "module_build_runner",
      "to": "user_data:none"
    },
    {
      "from": "msdmd_parser",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_parser",
      "to": "marker_for"
    },
    {
      "from": "msdmd_parser",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_parser",
      "to": "parse_file"
    },
    {
      "from": "msdmd_parser",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_parser",
      "to": "parse_text"
    },
    {
      "from": "msdmd_parser",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_parser",
      "to": "walk_tree"
    },
    {
      "from": "msdmd_parser",
      "kind": "owns",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_parser",
      "to": "a0p maintainer"
    },
    {
      "from": "msdmd_parser",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_parser",
      "to": "auth:none"
    },
    {
      "from": "msdmd_parser",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_parser",
      "to": "network:none"
    },
    {
      "from": "msdmd_parser",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_parser",
      "to": "storage:read"
    },
    {
      "from": "msdmd_parser",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_parser",
      "to": "user_data:none"
    },
    {
      "from": "msdmd_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_pkg",
      "to": "marker_for"
    },
    {
      "from": "msdmd_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_pkg",
      "to": "parse_file"
    },
    {
      "from": "msdmd_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_pkg",
      "to": "parse_text"
    },
    {
      "from": "msdmd_pkg",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_pkg",
      "to": "walk_tree"
    },
    {
      "from": "msdmd_refactor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_refactor",
      "to": "main"
    },
    {
      "from": "msdmd_refactor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_refactor",
      "to": "refactor_text"
    },
    {
      "from": "msdmd_refactor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_refactor",
      "to": "run"
    },
    {
      "from": "msdmd_refactor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "msdmd_refactor",
      "to": "summary"
    },
    {
      "from": "note_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "note_routes",
      "to": "NoteCreate"
    },
    {
      "from": "note_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "note_routes",
      "to": "NoteUpdate"
    },
    {
      "from": "note_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "note_routes",
      "to": "dispatch_reminder"
    },
    {
      "from": "note_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "note_routes",
      "to": "setup_note_routes"
    },
    {
      "from": "odysseus_api",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "odysseus_api",
      "to": "main"
    },
    {
      "from": "odysseus_api",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "odysseus_api",
      "to": "main"
    },
    {
      "from": "pairing",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pairing",
      "to": "default_port"
    },
    {
      "from": "pairing",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pairing",
      "to": "find_admin_user"
    },
    {
      "from": "pairing",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pairing",
      "to": "lan_ip_candidates"
    },
    {
      "from": "pairing",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pairing",
      "to": "mint_token"
    },
    {
      "from": "pairing",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pairing",
      "to": "pairing_payload"
    },
    {
      "from": "pairing",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pairing",
      "to": "pairing_qr_png_data_uri"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "create_form_markdown_document"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "create_plain_pdf_document"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "find_source_upload_id"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "load_field_sidecar"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "parse_markdown_annotations"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "parse_markdown_to_values"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "render_form_as_markdown"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "render_plain_pdf_markdown"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "save_field_sidecar"
    },
    {
      "from": "pdf_form_doc",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_form_doc",
      "to": "sidecar_path"
    },
    {
      "from": "pdf_forms",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_forms",
      "to": "extract_fields"
    },
    {
      "from": "pdf_forms",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_forms",
      "to": "fill_fields"
    },
    {
      "from": "pdf_forms",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_forms",
      "to": "has_form_fields"
    },
    {
      "from": "pdf_forms",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_forms",
      "to": "stamp_annotations"
    },
    {
      "from": "pdf_forms",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_forms",
      "to": "stamp_signatures"
    },
    {
      "from": "pdf_runtime",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pdf_runtime",
      "to": "load_pymupdf_for_pdf_viewer"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "PersonalDocsConfig"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "PersonalDocsManager"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "extract_office_text"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "extract_pdf_text"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "load_personal_index"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "read_text_file"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "retrieve_personal"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "retrieve_personal_keyword"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "split_chunks"
    },
    {
      "from": "personal_docs",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_docs",
      "to": "tokenize"
    },
    {
      "from": "personal_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "personal_routes",
      "to": "setup_personal_routes"
    },
    {
      "from": "platform_compat",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "platform_compat",
      "to": "detached_popen_kwargs"
    },
    {
      "from": "platform_compat",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "platform_compat",
      "to": "find_bash"
    },
    {
      "from": "platform_compat",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "platform_compat",
      "to": "git_bash_path"
    },
    {
      "from": "platform_compat",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "platform_compat",
      "to": "has_bash"
    },
    {
      "from": "platform_compat",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "platform_compat",
      "to": "kill_process_tree"
    },
    {
      "from": "platform_compat",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "platform_compat",
      "to": "pid_alive"
    },
    {
      "from": "platform_compat",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "platform_compat",
      "to": "run_script_argv"
    },
    {
      "from": "platform_compat",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "platform_compat",
      "to": "safe_chmod"
    },
    {
      "from": "platform_compat",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "platform_compat",
      "to": "which_tool"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "ProgressReporter"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "PullRequest"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "ScoredPullRequest"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "build_parser"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "build_structured_report"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "classify_areas"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "colorize"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "days_since"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "direct_auth_token_signal"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "duplicate_candidates"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "enable_windows_vt_mode"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "fetch_live_prs"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "hot_count_color"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "hot_files"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "is_docs_tooling_only"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "is_docs_tooling_path"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "load_json_file"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "locked_areas"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "main"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "merge_state_color"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "missing_file_metadata_count"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "missing_metadata_warning"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "normalize_pr"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "normalize_prs"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "overlap_clusters"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "parse_datetime"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "positive_int"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "priority_color"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "reference_time"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "render_json"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "render_markdown"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "render_terminal"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "safer_areas"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "score_pr"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "score_prs"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "shorten_text"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "should_show_progress"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "should_use_color"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "title_has_keyword"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "title_keywords"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "title_strongly_indicates_docs_tooling"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "words"
    },
    {
      "from": "pr_blocker_audit",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "pr_blocker_audit",
      "to": "write_output"
    },
    {
      "from": "prefs_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "prefs_routes",
      "to": "setup_prefs_routes"
    },
    {
      "from": "preset_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "preset_manager",
      "to": "PresetManager"
    },
    {
      "from": "preset_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "preset_routes",
      "to": "UserTemplateRequest"
    },
    {
      "from": "preset_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "preset_routes",
      "to": "setup_preset_routes"
    },
    {
      "from": "profiles",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "profiles",
      "to": "compute_serve_profiles"
    },
    {
      "from": "prompt_security",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "prompt_security",
      "to": "untrusted_context_message"
    },
    {
      "from": "providers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "providers",
      "to": "brave_search"
    },
    {
      "from": "providers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "providers",
      "to": "duckduckgo_search"
    },
    {
      "from": "providers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "providers",
      "to": "google_pse_search"
    },
    {
      "from": "providers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "providers",
      "to": "none"
    },
    {
      "from": "providers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "providers",
      "to": "searxng_search"
    },
    {
      "from": "providers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "providers",
      "to": "searxng_search_api"
    },
    {
      "from": "providers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "providers",
      "to": "serper_search"
    },
    {
      "from": "providers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "providers",
      "to": "tavily_search"
    },
    {
      "from": "query",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "query",
      "to": "build_enhanced_query"
    },
    {
      "from": "query",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "query",
      "to": "enhance_query"
    },
    {
      "from": "query",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "query",
      "to": "none"
    },
    {
      "from": "rag_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "rag_manager",
      "to": "RAGManager"
    },
    {
      "from": "rag_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "rag_server",
      "to": "call_tool"
    },
    {
      "from": "rag_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "rag_server",
      "to": "list_tools"
    },
    {
      "from": "rag_server",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "rag_server",
      "to": "run"
    },
    {
      "from": "rag_singleton",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "rag_singleton",
      "to": "get_rag_manager"
    },
    {
      "from": "rag_vector",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "rag_vector",
      "to": "VectorRAG"
    },
    {
      "from": "ranking",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ranking",
      "to": "none"
    },
    {
      "from": "ranking",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ranking",
      "to": "rank_search_results"
    },
    {
      "from": "ranking",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ranking",
      "to": "recency_score"
    },
    {
      "from": "rate_limiter",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "rate_limiter",
      "to": "RateLimiter"
    },
    {
      "from": "ratios_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "COMPUTERS"
    },
    {
      "from": "ratios_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "compute_calls_definitions"
    },
    {
      "from": "ratios_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "compute_imports_exports"
    },
    {
      "from": "ratios_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "compute_loc_comments"
    },
    {
      "from": "ratios_runner",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "run"
    },
    {
      "from": "ratios_runner",
      "kind": "owns",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "a0p maintainer"
    },
    {
      "from": "ratios_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "auth:none"
    },
    {
      "from": "ratios_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "network:none"
    },
    {
      "from": "ratios_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "storage:read"
    },
    {
      "from": "ratios_runner",
      "kind": "risk",
      "source_block": "CAPABILITIES",
      "source_id": "ratios_runner",
      "to": "user_data:none"
    },
    {
      "from": "readiness",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "readiness",
      "to": "check_readiness"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "ChatRequest"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "DirectoryRequest"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "ErrorResponse"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "MemoryAddRequest"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "MemoryResponse"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "MemoryUpdateRequest"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "PresetUpdateRequest"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "SessionCreateRequest"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "SessionResponse"
    },
    {
      "from": "request_models",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "request_models",
      "to": "UploadResponse"
    },
    {
      "from": "research",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "research",
      "to": "none"
    },
    {
      "from": "research_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "research_handler",
      "to": "ResearchHandler"
    },
    {
      "from": "research_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "research_handler",
      "to": "ResearchHandler"
    },
    {
      "from": "research_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "research_routes",
      "to": "setup_research_routes"
    },
    {
      "from": "research_utils",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "research_utils",
      "to": "is_low_quality"
    },
    {
      "from": "research_utils",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "research_utils",
      "to": "strip_thinking"
    },
    {
      "from": "routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "routes",
      "to": "mint_pairing_token"
    },
    {
      "from": "routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "routes",
      "to": "none"
    },
    {
      "from": "routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "routes",
      "to": "owner_can_see"
    },
    {
      "from": "routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "routes",
      "to": "setup_companion_routes"
    },
    {
      "from": "routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "routes",
      "to": "token_owner"
    },
    {
      "from": "search",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "search",
      "to": "none"
    },
    {
      "from": "search",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "search",
      "to": "none"
    },
    {
      "from": "search_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "search_routes",
      "to": "setup_search_routes"
    },
    {
      "from": "secret_storage",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "secret_storage",
      "to": "decrypt"
    },
    {
      "from": "secret_storage",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "secret_storage",
      "to": "encrypt"
    },
    {
      "from": "secret_storage",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "secret_storage",
      "to": "is_encrypted"
    },
    {
      "from": "seed_demo_emails",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "seed_demo_emails",
      "to": "build_dataset"
    },
    {
      "from": "seed_demo_emails",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "seed_demo_emails",
      "to": "main"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "DocChunk"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "DocsService"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "IndexResult"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "Memory"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "MemorySearchResult"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "MemoryService"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "ResearchResult"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "ResearchService"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "ResearchSource"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "SearchResponse"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "SearchResult"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "SearchService"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "ShellResult"
    },
    {
      "from": "service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "service",
      "to": "ShellService"
    },
    {
      "from": "services",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "services",
      "to": "none"
    },
    {
      "from": "session_actions",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "session_actions",
      "to": "run_auto_sort"
    },
    {
      "from": "session_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "session_manager",
      "to": "SessionManager"
    },
    {
      "from": "session_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "session_routes",
      "to": "setup_session_routes"
    },
    {
      "from": "session_search",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "session_search",
      "to": "SessionSearchResult"
    },
    {
      "from": "session_search",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "session_search",
      "to": "search_session_messages"
    },
    {
      "from": "settings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "settings",
      "to": "get_setting"
    },
    {
      "from": "settings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "settings",
      "to": "get_user_setting"
    },
    {
      "from": "settings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "settings",
      "to": "is_setting_overridden"
    },
    {
      "from": "settings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "settings",
      "to": "load_features"
    },
    {
      "from": "settings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "settings",
      "to": "load_settings"
    },
    {
      "from": "settings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "settings",
      "to": "save_features"
    },
    {
      "from": "settings",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "settings",
      "to": "save_settings"
    },
    {
      "from": "settings_scrub",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "settings_scrub",
      "to": "is_secret_key"
    },
    {
      "from": "settings_scrub",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "settings_scrub",
      "to": "scrub_settings"
    },
    {
      "from": "setup",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "setup",
      "to": "check_deps"
    },
    {
      "from": "setup",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "setup",
      "to": "create_default_admin"
    },
    {
      "from": "setup",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "setup",
      "to": "create_dirs"
    },
    {
      "from": "setup",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "setup",
      "to": "create_env"
    },
    {
      "from": "setup",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "setup",
      "to": "init_database"
    },
    {
      "from": "setup",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "setup",
      "to": "main"
    },
    {
      "from": "shell",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "shell",
      "to": "none"
    },
    {
      "from": "shell_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "shell_routes",
      "to": "ShellExecRequest"
    },
    {
      "from": "shell_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "shell_routes",
      "to": "setup_shell_routes"
    },
    {
      "from": "signature_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "signature_routes",
      "to": "SignatureCreate"
    },
    {
      "from": "signature_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "signature_routes",
      "to": "setup_signature_routes"
    },
    {
      "from": "skill_extractor",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_extractor",
      "to": "maybe_extract_skill"
    },
    {
      "from": "skill_format",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_format",
      "to": "Skill"
    },
    {
      "from": "skill_format",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_format",
      "to": "emit_body"
    },
    {
      "from": "skill_format",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_format",
      "to": "emit_frontmatter"
    },
    {
      "from": "skill_format",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_format",
      "to": "parse_body"
    },
    {
      "from": "skill_format",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_format",
      "to": "parse_frontmatter"
    },
    {
      "from": "skill_format",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_format",
      "to": "slugify"
    },
    {
      "from": "skill_importer",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_importer",
      "to": "ResolvedSource"
    },
    {
      "from": "skill_importer",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_importer",
      "to": "SkillImportError"
    },
    {
      "from": "skill_importer",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_importer",
      "to": "default_category_from_source"
    },
    {
      "from": "skill_importer",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_importer",
      "to": "fetch_skill_bundle"
    },
    {
      "from": "skill_importer",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_importer",
      "to": "parse_skill_source"
    },
    {
      "from": "skill_importer",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skill_importer",
      "to": "pick_skill_md"
    },
    {
      "from": "skills",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skills",
      "to": "SkillsManager"
    },
    {
      "from": "skills_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skills_routes",
      "to": "SkillAddRequest"
    },
    {
      "from": "skills_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skills_routes",
      "to": "SkillImportUrlRequest"
    },
    {
      "from": "skills_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skills_routes",
      "to": "SkillUpdateRequest"
    },
    {
      "from": "skills_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skills_routes",
      "to": "run_scheduled_skill_audit"
    },
    {
      "from": "skills_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "skills_routes",
      "to": "setup_skills_routes"
    },
    {
      "from": "stt",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "stt",
      "to": "none"
    },
    {
      "from": "stt_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "stt_routes",
      "to": "setup_stt_routes"
    },
    {
      "from": "stt_service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "stt_service",
      "to": "STTService"
    },
    {
      "from": "stt_service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "stt_service",
      "to": "get_stt_service"
    },
    {
      "from": "task_endpoint",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "task_endpoint",
      "to": "resolve_task_endpoint"
    },
    {
      "from": "task_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "task_routes",
      "to": "TaskCreate"
    },
    {
      "from": "task_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "task_routes",
      "to": "TaskUpdate"
    },
    {
      "from": "task_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "task_routes",
      "to": "setup_task_routes"
    },
    {
      "from": "task_scheduler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "task_scheduler",
      "to": "TaskScheduler"
    },
    {
      "from": "task_scheduler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "task_scheduler",
      "to": "compute_next_run"
    },
    {
      "from": "teacher_escalation",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "teacher_escalation",
      "to": "escalate_and_learn"
    },
    {
      "from": "teacher_escalation",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "teacher_escalation",
      "to": "evaluate_turn_regex"
    },
    {
      "from": "teacher_escalation",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "teacher_escalation",
      "to": "is_self_hosted"
    },
    {
      "from": "teacher_escalation",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "teacher_escalation",
      "to": "maybe_escalate"
    },
    {
      "from": "teacher_escalation",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "teacher_escalation",
      "to": "run_teacher_inline"
    },
    {
      "from": "text_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "text_helpers",
      "to": "normalize_thinking_markup"
    },
    {
      "from": "text_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "text_helpers",
      "to": "strip_think"
    },
    {
      "from": "text_helpers",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "text_helpers",
      "to": "strip_thinking"
    },
    {
      "from": "tls_overrides",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tls_overrides",
      "to": "llm_verify"
    },
    {
      "from": "tool_execution",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_execution",
      "to": "execute_tool_block"
    },
    {
      "from": "tool_execution",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_execution",
      "to": "format_tool_result"
    },
    {
      "from": "tool_execution",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_execution",
      "to": "get_mcp_manager"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "clear_active_document"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_adopt_served_model"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_api_call"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_app_api"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_cancel_download"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_create_document"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_download_model"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_edit_document"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_edit_image"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_list_cached_models"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_list_cookbook_servers"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_list_downloads"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_list_serve_presets"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_list_served_models"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_calendar"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_contact"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_documents"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_endpoints"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_mcp"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_notes"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_research"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_settings"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_skills"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_tasks"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_tokens"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_manage_webhooks"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_resolve_contact"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_search_chats"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_search_hf_models"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_serve_model"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_serve_preset"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_stop_served_model"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_suggest_document"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_tail_serve_output"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_trigger_research"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_update_document"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_vault_get"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_vault_search"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "do_vault_unlock"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "get_active_document"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "get_mcp_manager"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "parse_edit_blocks"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "parse_suggest_blocks"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "set_active_document"
    },
    {
      "from": "tool_implementations",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_implementations",
      "to": "set_active_model"
    },
    {
      "from": "tool_index",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_index",
      "to": "ToolIndex"
    },
    {
      "from": "tool_index",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_index",
      "to": "get_tool_index"
    },
    {
      "from": "tool_parsing",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_parsing",
      "to": "parse_tool_blocks"
    },
    {
      "from": "tool_parsing",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_parsing",
      "to": "strip_tool_blocks"
    },
    {
      "from": "tool_schemas",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_schemas",
      "to": "function_call_to_tool_block"
    },
    {
      "from": "tool_security",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_security",
      "to": "blocked_tools_for_owner"
    },
    {
      "from": "tool_security",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_security",
      "to": "is_public_blocked_tool"
    },
    {
      "from": "tool_security",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_security",
      "to": "owner_is_admin_or_single_user"
    },
    {
      "from": "tool_security",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tool_security",
      "to": "plan_mode_disabled_tools"
    },
    {
      "from": "topic_analyzer",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "topic_analyzer",
      "to": "analyze_topics"
    },
    {
      "from": "tts",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tts",
      "to": "none"
    },
    {
      "from": "tts_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tts_routes",
      "to": "TTSRequest"
    },
    {
      "from": "tts_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tts_routes",
      "to": "setup_tts_routes"
    },
    {
      "from": "tts_service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tts_service",
      "to": "TTSService"
    },
    {
      "from": "tts_service",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "tts_service",
      "to": "get_tts_service"
    },
    {
      "from": "update_database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "update_database",
      "to": "add_column_sqlite"
    },
    {
      "from": "update_database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "update_database",
      "to": "check_column_exists"
    },
    {
      "from": "update_database",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "update_database",
      "to": "update_database"
    },
    {
      "from": "upload_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "upload_handler",
      "to": "UploadHandler"
    },
    {
      "from": "upload_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "upload_handler",
      "to": "count_recent_uploads"
    },
    {
      "from": "upload_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "upload_handler",
      "to": "is_valid_upload_id"
    },
    {
      "from": "upload_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "upload_handler",
      "to": "secure_filename"
    },
    {
      "from": "upload_limits",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "upload_limits",
      "to": "format_byte_limit"
    },
    {
      "from": "upload_limits",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "upload_limits",
      "to": "read_upload_limited"
    },
    {
      "from": "upload_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "upload_routes",
      "to": "setup_upload_routes"
    },
    {
      "from": "url_safety",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "url_safety",
      "to": "check_outbound_url"
    },
    {
      "from": "url_security",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "url_security",
      "to": "is_public_http_url"
    },
    {
      "from": "url_security",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "url_security",
      "to": "validate_public_http_url"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "clear_user_time_context"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "current_datetime_prompt"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "format_utc_offset"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "get_user_tz_name"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "get_user_tz_offset"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "now_user_local"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "set_user_tz_name"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "set_user_tz_offset"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "timezone_label"
    },
    {
      "from": "user_time",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "user_time",
      "to": "user_timezone"
    },
    {
      "from": "vault_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "vault_routes",
      "to": "VaultConfig"
    },
    {
      "from": "vault_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "vault_routes",
      "to": "VaultLoginRequest"
    },
    {
      "from": "vault_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "vault_routes",
      "to": "VaultUnlockRequest"
    },
    {
      "from": "vault_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "vault_routes",
      "to": "setup_vault_routes"
    },
    {
      "from": "visual_report",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "visual_report",
      "to": "generate_visual_report"
    },
    {
      "from": "visual_report",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "visual_report",
      "to": "json_dumps_str"
    },
    {
      "from": "webhook_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "webhook_manager",
      "to": "WebhookManager"
    },
    {
      "from": "webhook_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "webhook_manager",
      "to": "sanitize_error"
    },
    {
      "from": "webhook_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "webhook_manager",
      "to": "validate_events"
    },
    {
      "from": "webhook_manager",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "webhook_manager",
      "to": "validate_webhook_url"
    },
    {
      "from": "webhook_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "webhook_routes",
      "to": "setup_webhook_routes"
    },
    {
      "from": "workspace_routes",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "workspace_routes",
      "to": "setup_workspace_routes"
    },
    {
      "from": "youtube",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube",
      "to": "none"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "extract_transcript_async"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "extract_transcript_async"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "extract_youtube_id"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "extract_youtube_id"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "fetch_youtube_comments"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "fetch_youtube_comments"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "format_comments_for_context"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "format_comments_for_context"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "format_transcript_for_context"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "format_transcript_for_context"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "init_youtube"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "init_youtube"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "is_youtube_url"
    },
    {
      "from": "youtube_handler",
      "kind": "exposes",
      "source_block": "CAPABILITIES",
      "source_id": "youtube_handler",
      "to": "is_youtube_url"
    },
    {
      "from": "boundaries_runner",
      "kind": "owns",
      "source_block": "MODULE_BUILD",
      "source_id": "boundaries_runner",
      "to": "a0p maintainer"
    },
    {
      "from": "capabilities_runner",
      "kind": "owns",
      "source_block": "MODULE_BUILD",
      "source_id": "capabilities_runner",
      "to": "a0p maintainer"
    },
    {
      "from": "module_build_runner",
      "kind": "owns",
      "source_block": "MODULE_BUILD",
      "source_id": "module_build_runner",
      "to": "a0p maintainer"
    },
    {
      "from": "msdmd_parser",
      "kind": "owns",
      "source_block": "MODULE_BUILD",
      "source_id": "msdmd_parser",
      "to": "a0p maintainer"
    },
    {
      "from": "ratios_runner",
      "kind": "owns",
      "source_block": "MODULE_BUILD",
      "source_id": "ratios_runner",
      "to": "a0p maintainer"
    }
  ],
  "gaps": [],
  "repo": "The-Interdependency/odysseus-a0"
});
