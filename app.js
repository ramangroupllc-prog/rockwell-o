console.log("app.js started");

console.log("ROCKWELL_CONFIG =", window.ROCKWELL_CONFIG);

console.log("supabase =", window.supabase);

const { supabaseUrl, supabaseAnonKey } = window.ROCKWELL_CONFIG;

const supabase = window.supabase.createClient(
  supabaseUrl,
  supabaseAnonKey
);

document.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");

  app.innerHTML = `
    <div style="padding:40px;font-family:Arial,sans-serif;">
      <h1>🏠 Rockwell One</h1>

      <p>Supabase Connection Test</p>

      <button id="test">Test Database</button>

      <pre id="output" style="margin-top:20px;background:#eee;padding:15px;"></pre>
    </div>
  `;

  document.getElementById("test").addEventListener("click", async () => {

    const output = document.getElementById("output");

    output.textContent = "Connecting...";

    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .limit(5);

    if (error) {
      output.textContent = "ERROR:\n\n" + error.message;
    } else {
      output.textContent = JSON.stringify(data, null, 2);
    }

  });
});