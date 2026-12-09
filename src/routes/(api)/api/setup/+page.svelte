<script>
  // Svelte utilities
  import { goto, invalidateAll } from "$app/navigation";

  // Utilities
  import { toastError, toastSuccess } from "$lib/utils/toast";
  import { sleep } from "$lib/utils/delay";
  
  // Components
  import Form from "$lib/components/Forms/Form.svelte";
  import Input from "$lib/components/Admin/Inputs/Input.svelte";
  import Loader from "$lib/components/Placeholders/Loader.svelte";

  // Props
  let {
    data
  } = $props();
  
  // Form values
  let email = $state(null);
  let username = $state(null);
  let displayname = $state(null);
  let password = $state(null);
  let passwordConfirm = $state(null);
  
  // Form state
  let loading = $state(false);
  let showPass = $state(false);

  // Form submit handler
  const handleSubmit = ({ formData }) => { // `formData` is passed by the `use:enhance` attribute on the form element.
    loading = true;

    // Once we get a response from the server...
    return async ({ result, cookies }) => {
      if (result?.data?.success) {
        invalidateAll();
        await sleep(1000);
        toastSuccess("App setup was successful!", "Welcome to your new site!");
        goto('/_cc_admin');
      } else {
        toastError("Failed to setup!", result?.data?.error);
      }
      loading = false;
    };
  };

  // Discard all data
  function handleDiscard() {
    email = null;
    username = null;
    displayname = null;
    password = null;
    passwordConfirm = null;
  }
</script>

<!-- Page section -->
<section class="h-svh p-4 grid place-items-center">
  <div class="w-full max-w-2xl space-y-4">
    <div class="w-full p-8 border bg-surface-50-950 rounded-2xl space-y-6">
      {#if !data?.settings?.setup_complete && data?.can_setup}
      <!-- Page title -->
      <h3 class="h3 text-center underline">Setup Wizard</h3>
      
      <!-- Form -->
        <Form
          action="?/setup"
          method="POST"
          enctype="multipart/form-data"
          onSubmit={handleSubmit}
          class="w-full space-y-6 border-0"
        >
          <Loader {loading} />

          <!-- Input group -->
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2 w-full">
            <!-- Email -->
            <Input
              type="email"
              name="email"
              label="Email"
              required
              autocomplete="email"
              desc="Must be a valid email address."
              placeholder="admin@example.com"
              class="w-full"
              inputClasses="w-full"
            >
              {#snippet tooltip()}
                <p class="">Provide a valid email address.</p>
              {/snippet}
            </Input>

            <!-- Username -->
            <Input
              type="text"
              name="username"
              label="Username"
              desc="A unique username for your account. (Restrictions apply)"
              placeholder="my.username76"
              class="w-full"
              inputClasses="w-full"
            >
              {#snippet tooltip()}
                <p class="">No special characters or spaces are allowed. Only lower case letters, numbers, and periods.</p>
              {/snippet}
            </Input>

            <!-- Display Name -->
            <Input
              type="text"
              name="displayname"
              label="Display Name"
              desc="A cosmetic name that will be displayed on your profile."
              placeholder="My Display Name!"
              class="w-full"
              inputClasses="w-full"
            >
              {#snippet tooltip()}
                <p class="">This can contain special characters, spaces, pretty much anything you want.</p>
              {/snippet}
            </Input>
          </div>

          <!-- Input group -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
            <!-- Password -->
            <Input
              type="password"
              name="password"
              label="Password"
              desc="Min: 8, Max: 64, Must contain one uppercase & lowercase character, one number, and one special character."
              class="w-full"
              bind:show={showPass}
            >
              {#snippet tooltip()}
                <p class="">Password must be:<br>At least 8 characters long<br>Contain at least one upper and lower case letter, one number, and one special character !@#$%^&*</p>
              {/snippet}
            </Input>

            <!-- Password confirm -->
            <Input
              type="password"
              name="passwordConfirm"
              label="Confirm Password"
              desc="Must match the previously entered password."
              class="w-full"
              bind:show={showPass}
            >
              {#snippet tooltip()}
                <p class="">Must match the previous password input.</p>
              {/snippet}
            </Input>
          </div>

          <hr class="hr">

          <!-- Submit -->
          <button type="submit" class="btn w-full text-lg font-semibold preset-filled-success-500">Setup App</button>
        </Form>

      <!-- If setup has complete or token is missing -->
      {:else}
        <h3 class="h3 text-center underline">Invalid link: Cannot access setup</h3>
        <ul class="mt-4 flex flex-col gap-2 list-disc list-inside">
          <li class="">If you are self-hosting, check your server/Docker logs for details.</li>
          <li class="">If you are on a paid hosting plan, be sure to check your email for setup instructions.</li>
          <li class="">If you need assistance, use the link below to access troubleshooting documentation or reach out in the Comix Cleric Discord server.</li>
        </ul>
      {/if}
    </div>

    <!-- Troubleshooting -->
    {#if data?.settings?.setup_complete || !data?.can_setup}
      <div class="w-fit mx-auto">
        <a href="https://comixcleric.com/docs/comix-cleric/troubleshooting" target="_blank" class="anchor">Troubleshooting documentation</a>
      </div>
    {/if}
  </div>
</section>
