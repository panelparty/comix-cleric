// Creates default datebase entries and first admin user

// Seed data
import {
  blog_types,
  cast_types,
  content_ratings,
  gallery_types,
  globals,
  languages,
  links,
  pages,
  series,
  themes,
  update_types,
} from "$lib/ComixClericLib/data/default.js";

// Utilities
import { formAction } from "$lib/utils/api/handler.js";
import { checkToken } from "$lib/utils/crypt.js";
import { consoleError, consoleInfo, consoleSuccess } from "$lib/utils/debug.js";
import {
  displaynameSchema,
  emailSchema,
  passSchema,
  serverValidate,
  usernameSchema,
} from "$lib/utils/validation/schema.js";
import { error } from "@sveltejs/kit";
import { redirect } from "@sveltejs/kit";

// Conflict prevention
let setup_running = false;

// Load page data
export const load = async ({ locals, params, url }) => {
  // If app is set up, redirect to homepage.
  if (locals?.settings?.setup_complete) {
    throw redirect(303, "/");
  }

  // Get token from search params
  let token = url.searchParams.get("token");

  // If token is missing or does not match
  if (!checkToken(token, locals?.setup_token))
    return { can_setup: false, token };

  return { can_setup: true, token};
};

// Form actions
export const actions = {
  // Setup
  setup: formAction(async ({ data, db, auth, locals }) => {
    try {
      // Fail early if setup is running
      if (setup_running) return { success: false, error: "Setup already in progress." };
  
      // Get token from formData
      const token = data.get("token");
  
      // Check token validity
      if (!checkToken(token, locals?.setup_token)) throw error(403, "Invalid token");
      
      if (locals?.settings?.setup_complete) {
        consoleError("Setup already completed.");
        throw redirect(303, "/");
      }
  
      // Start setup process
      consoleInfo("Attempting setup...");
      setup_running = true;
  
      const email = data.get("email");
      const username = data.get("username");
      const displayname = data.get("displayname");
      const password = data.get("password");
      const passwordConfirm = data.get("passwordConfirm");
  
      const invalid = serverValidate(
        [emailSchema, email],
        [usernameSchema, username],
        [displaynameSchema, displayname],
        [passSchema, password],
        [passSchema, passwordConfirm],
      );
      if (invalid) {
        return invalid;
      }
  
      if (password != passwordConfirm) {
        throw error(400, "Passwords do not match.");
      }
  
      const resUser = await auth.signUpEmail({
        email,
        password,
        name: username,
      });
      
      await db.update("user", resUser?.user?.id, {
        status: "active",
        username,
        displayname,
        project_role: "Creator",
        emailVerified: true,
        owner: true,
        role: "admin",
      });
  
      // Auto-login (does not populate well without logging back out)
      // await auth.signInEmail({
      //   email: email,
      //   password: password,
      // });
  
      // Submit default database data with custom values.
      await seedDB(db, data, resUser?.user);
    } finally {
      setup_running = false;
    }

    return {};
  }, { admin: false, user: false }),
};

// Submits default database data
// Add formData to use custom values from form inputs
async function seedDB(db, formData, user) {
  // Seed the database with the existing datasets
  consoleInfo("Seeding database...");

  // Add Languages/Locale data
  await Promise.all(languages.map((item) => db.create("languages", item)));
  consoleSuccess("Inserted Languages");

  // Add Globals data
  // (Also make it available for later use)
  const [resGlobals] = await Promise.all(globals.map((item) => db.create("globals", item)));
  consoleSuccess("Inserted Globals");

  // Add Content Ratings data
  await Promise.all(content_ratings.map((item) => db.create("content_ratings", item)));
  consoleSuccess("Inserted Content Ratings");

  // Add Series data
  await db.create("series", series[0]);
  consoleSuccess("Inserted Series");

  // Add Themes data
  await db.create("themes", themes[0]);
  consoleSuccess("Inserted Themes");

  // Add Pages data
  await Promise.all(pages.map((item) => db.create("pages", item)));
  consoleSuccess("Inserted Pages");

  // Add Links data
  await Promise.all(links.map((item) => db.create("links", {...item, user: user?.id})));
  consoleSuccess("Inserted Links");

  // Add Update Types data
  await Promise.all(update_types.map((item) => db.create("update_types", item)));
  consoleSuccess("Inserted Update Types");

  // Add Blog Types data
  await Promise.all(blog_types.map((item) => db.create("blog_types", item)));
  consoleSuccess("Inserted Blog Types");

  // Add Cast Types data
  await Promise.all(cast_types.map((item) => db.create("cast_types", item)));
  consoleSuccess("Inserted Cast Types");

  // Add Gallery Types data
  await Promise.all(gallery_types.map((item) => db.create("gallery_types", item)));
  consoleSuccess("Inserted Gallery Types");

  // If all else completes successfully, set the completed flag
  await db.update("globals", resGlobals?.id, {
    setup_complete: true,
  });

  // All steps completed
  consoleSuccess("Done!");
}
