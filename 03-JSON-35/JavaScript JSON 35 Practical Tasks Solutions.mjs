export const ENDPOINTS = Object.freeze({
  users: "https://jsonplaceholder.typicode.com/users",
  post1: "https://jsonplaceholder.typicode.com/posts/1",
  todos: "https://jsonplaceholder.typicode.com/todos",
  photos: "https://jsonplaceholder.typicode.com/photos",
  posts: "https://jsonplaceholder.typicode.com/posts",
  user1: "https://jsonplaceholder.typicode.com/users/1",
  comments: "https://jsonplaceholder.typicode.com/comments",
  todo1: "https://jsonplaceholder.typicode.com/todos/1",
  products: "https://dummyjson.com/products?limit=10",
});

export function task01ParseName() {
  const data = '{"name":"John","age":30}';
  return JSON.parse(data).name;
}

export function task02StudentNames() {
  const studentsJSON = '[{"name":"Ali"},{"name":"Lina"}]';
  return JSON.parse(studentsJSON).map((student) => student.name);
}

export function task03MathScore() {
  const info = '{"user":{"name":"Sara","scores":{"math":90}}}';
  return JSON.parse(info).user.scores.math;
}

export function task04RepairInvalidJson() {
  const invalid = "{'name':'Omar','active':true,}";
  const repaired = '{"name":"Omar","active":true}';
  return { invalid, repaired, value: JSON.parse(repaired) };
}

export function task05ChangeAge() {
  const personJSON = '{"name":"Adam","age":22}';
  const person = JSON.parse(personJSON);
  person.age = 23;
  return person;
}

export function task06BooleanAndNullTypes() {
  const statusJSON = '{"active":true,"data":null}';
  const value = JSON.parse(statusJSON);
  return {
    active: { value: value.active, type: typeof value.active },
    data: { value: value.data, type: typeof value.data },
    note: "typeof null returns 'object' بسبب سلوك تاريخي في JavaScript.",
  };
}

export function task07GradesTotal() {
  const gradesJSON = '{"grades":[50,60,70]}';
  return JSON.parse(gradesJSON).grades.reduce((sum, grade) => sum + grade, 0);
}

export function task08ProductsAbove50() {
  const productsJSON =
    '[{"name":"Mouse","price":25},{"name":"Keyboard","price":75},{"name":"Monitor","price":220}]';
  return JSON.parse(productsJSON)
    .filter((product) => product.price > 50)
    .map((product) => product.name);
}

export function task09DateObject() {
  const dateJSON = '{"created":"2024-01-10"}';
  const value = JSON.parse(dateJSON);
  value.created = new Date(value.created);
  return value.created;
}

export function task10RenderTasks(target) {
  const tasksJSON = '{"tasks":["Read","Code","Review"]}';
  const tasks = JSON.parse(tasksJSON).tasks;
  if (target) {
    target.replaceChildren();
    for (const task of tasks) {
      const item = target.ownerDocument.createElement("li");
      item.textContent = task;
      target.append(item);
    }
  }
  return tasks;
}

export function task11StringifyUser() {
  const user = { name: "Mona", age: 28 };
  return JSON.stringify(user);
}

export function task12StringifySkills() {
  const student = {
    name: "Rami",
    skills: ["JavaScript", "HTML", "CSS"],
  };
  return JSON.stringify(student);
}

export function task13StoreSettings(storage) {
  const settings = { theme: "dark", lang: "en" };
  const json = JSON.stringify(settings);
  storage?.setItem("settings", json);
  return json;
}

export function task14HidePassword() {
  const account = { username: "admin", password: "1234" };
  return JSON.stringify(account, (key, value) =>
    key === "password" ? undefined : value,
  );
}

export function task15StringifyDate() {
  const event = {
    title: "Workshop",
    date: new Date("2025-05-20T00:00:00.000Z"),
  };
  return JSON.stringify(event);
}

export function task16FunctionIsOmitted() {
  const obj = {
    name: "Test",
    action() {
      return 5;
    },
  };
  return JSON.stringify(obj);
}

export function task17PrettyJson() {
  const obj = { name: "Test", scores: [80, 90], active: true };
  return JSON.stringify(obj, null, 2);
}

export function task18InvoiceStringLength() {
  const invoice = {
    invoiceNo: "INV-1001",
    products: [
      { name: "Keyboard", quantity: 1, price: 75 },
      { name: "Mouse", quantity: 2, price: 25 },
    ],
    total: 125,
  };
  const json = JSON.stringify(invoice);
  return { invoice, json, length: json.length };
}

export function task19RoundTripUser() {
  const user = {
    name: "Lina",
    tasks: [
      { title: "Read", completed: true },
      { title: "Practice", completed: false },
    ],
  };
  return JSON.parse(JSON.stringify(user));
}

export function task20LargeObjectRoundTrip(target) {
  const largeObject = {
    user: {
      id: 7,
      name: "Sara",
      preferences: { theme: "dark", language: "ar" },
    },
    tasks: [
      { id: 1, title: "Learn JSON", done: true },
      { id: 2, title: "Use Fetch API", done: false },
    ],
  };
  const restored = JSON.parse(JSON.stringify(largeObject));
  if (target) target.textContent = JSON.stringify(restored, null, 2);
  return restored;
}

export async function requestJson(
  url,
  options = {},
  fetchImpl = globalThis.fetch,
) {
  if (typeof fetchImpl !== "function") {
    throw new TypeError("A fetch implementation is required.");
  }
  const response = await fetchImpl(url, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText || "Request failed"}`);
  }
  return response.json();
}

function renderSimpleList(target, values) {
  if (!target) return;
  target.replaceChildren();
  for (const value of values) {
    const item = target.ownerDocument.createElement("li");
    item.textContent = value;
    target.append(item);
  }
}

export async function task21FetchUserNames(target, fetchImpl = globalThis.fetch) {
  const users = await requestJson(ENDPOINTS.users, {}, fetchImpl);
  const names = users.map((user) => user.name);
  renderSimpleList(target, names);
  return names;
}

export async function task22FetchPostTitle(target, fetchImpl = globalThis.fetch) {
  const post = await requestJson(ENDPOINTS.post1, {}, fetchImpl);
  if (target) target.textContent = post.title;
  return post.title;
}

export async function task23CompletedTodos(target, fetchImpl = globalThis.fetch) {
  const todos = await requestJson(ENDPOINTS.todos, {}, fetchImpl);
  const completed = todos.filter((todo) => todo.completed === true);
  renderSimpleList(
    target,
    completed.slice(0, 20).map((todo) => todo.title),
  );
  return completed;
}

export async function task24FirstPhoto(target, fetchImpl = globalThis.fetch) {
  const photos = await requestJson(ENDPOINTS.photos, {}, fetchImpl);
  const first = photos[0];
  if (target && first) {
    target.src = first.url || first.thumbnailUrl;
    target.alt = first.title || "First API photo";
  }
  return first;
}

export async function task25CreatePost(target, fetchImpl = globalThis.fetch) {
  const payload = {
    title: "JSON practical task",
    body: "Created with fetch POST",
    userId: 1,
  };
  const created = await requestJson(
    ENDPOINTS.posts,
    {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify(payload),
    },
    fetchImpl,
  );
  if (target) target.textContent = JSON.stringify(created, null, 2);
  return created;
}

export async function task26UserCard(target, fetchImpl = globalThis.fetch) {
  const user = await requestJson(ENDPOINTS.user1, {}, fetchImpl);
  if (target) {
    target.replaceChildren();
    const wrapper = target.ownerDocument.createElement("article");
    wrapper.className = "user-profile";
    const name = target.ownerDocument.createElement("h4");
    const email = target.ownerDocument.createElement("p");
    const city = target.ownerDocument.createElement("p");
    name.textContent = user.name;
    email.textContent = `Email: ${user.email}`;
    city.textContent = `City: ${user.address?.city ?? "Unknown"}`;
    wrapper.append(name, email, city);
    target.append(wrapper);
  }
  return user;
}

export async function task27FirstFiveComments(
  target,
  fetchImpl = globalThis.fetch,
) {
  const comments = await requestJson(ENDPOINTS.comments, {}, fetchImpl);
  const firstFive = comments.slice(0, 5);
  if (target) {
    target.replaceChildren();
    for (const comment of firstFive) {
      const article = target.ownerDocument.createElement("article");
      article.className = "comment";
      const title = target.ownerDocument.createElement("strong");
      const email = target.ownerDocument.createElement("p");
      const body = target.ownerDocument.createElement("p");
      title.textContent = comment.name;
      email.textContent = comment.email;
      body.textContent = comment.body;
      article.append(title, email, body);
      target.append(article);
    }
  }
  return firstFive;
}

export async function task28FetchOnClick(target, fetchImpl = globalThis.fetch) {
  const data = await requestJson(ENDPOINTS.todo1, {}, fetchImpl);
  if (target) target.textContent = JSON.stringify(data, null, 2);
  return data;
}

export async function task29PrettyApiJson(target, fetchImpl = globalThis.fetch) {
  const data = await requestJson(ENDPOINTS.user1, {}, fetchImpl);
  const pretty = JSON.stringify(data, null, 2);
  if (target) target.textContent = pretty;
  return pretty;
}

export async function task30ProductsTable(
  table,
  fetchImpl = globalThis.fetch,
) {
  const data = await requestJson(ENDPOINTS.products, {}, fetchImpl);
  const products = data.products ?? [];
  if (table) {
    const body = table.tBodies[0] ?? table.createTBody();
    body.replaceChildren();
    for (const product of products) {
      const row = body.insertRow();
      row.insertCell().textContent = product.title;
      row.insertCell().textContent = `$${Number(product.price).toFixed(2)}`;
      row.insertCell().textContent = product.category;
    }
  }
  return products;
}

export function task31SafeParse(text, target) {
  try {
    const data = JSON.parse(text);
    const result = { ok: true, data, error: null };
    if (target) target.textContent = "JSON صالح وتم تحليله بنجاح.";
    return result;
  } catch (error) {
    const result = { ok: false, data: null, error: error.message };
    if (target) target.textContent = `تعذر تحليل JSON: ${error.message}`;
    return result;
  }
}

export function filterUsers(users, query) {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return users;
  return users.filter((user) =>
    [user.name, user.email]
      .filter(Boolean)
      .some((value) => value.toLocaleLowerCase().includes(normalized)),
  );
}

export async function task32LoadSearchUsers(fetchImpl = globalThis.fetch) {
  return requestJson(ENDPOINTS.users, {}, fetchImpl);
}

export const DEFAULT_DASHBOARD_SETTINGS = Object.freeze({
  theme: "light",
  language: "ar",
});

export function loadDashboardSettings(storage) {
  try {
    const saved = storage?.getItem("dashboardSettings");
    if (!saved) return { ...DEFAULT_DASHBOARD_SETTINGS };
    return { ...DEFAULT_DASHBOARD_SETTINGS, ...JSON.parse(saved) };
  } catch {
    return { ...DEFAULT_DASHBOARD_SETTINGS };
  }
}

export function task33SaveDashboardSettings(settings, storage, root) {
  const normalized = {
    theme: settings.theme === "dark" ? "dark" : "light",
    language: settings.language === "en" ? "en" : "ar",
  };
  storage?.setItem("dashboardSettings", JSON.stringify(normalized));
  if (root) {
    root.dataset.theme = normalized.theme;
    root.lang = normalized.language;
    root.dir = normalized.language === "ar" ? "rtl" : "ltr";
  }
  return normalized;
}

export function task34MergeData(remoteData, localSettings) {
  return { ...remoteData, ...localSettings };
}

export function buildChartModel(values) {
  const safeValues = values.map((item) => ({
    label: String(item.label),
    value: Number(item.value) || 0,
  }));
  const max = Math.max(...safeValues.map((item) => item.value), 1);
  return safeValues.map((item) => ({
    ...item,
    heightPercent: (item.value / max) * 100,
  }));
}

export function renderBarChart(values, container) {
  const model = buildChartModel(values);
  if (!container) return model;
  container.replaceChildren();
  for (const item of model) {
    const bar = container.ownerDocument.createElement("div");
    bar.className = "bar";
    const value = container.ownerDocument.createElement("span");
    value.className = "bar__value";
    value.textContent = item.value.toFixed(2);
    const column = container.ownerDocument.createElement("div");
    column.className = "bar__column";
    column.style.height = `${item.heightPercent}%`;
    const label = container.ownerDocument.createElement("span");
    label.className = "bar__label";
    label.title = item.label;
    label.textContent = item.label;
    bar.append(value, column, label);
    container.append(bar);
  }
  return model;
}

export async function task35ApiChart(container, fetchImpl = globalThis.fetch) {
  const products = await task30ProductsTable(null, fetchImpl);
  const values = products.slice(0, 7).map((product) => ({
    label: product.title,
    value: product.price,
  }));
  return renderBarChart(values, container);
}

export function runCoreSolutions(documentRef = globalThis.document) {
  const parseResults = [
    [1, task01ParseName()],
    [2, task02StudentNames()],
    [3, task03MathScore()],
    [4, task04RepairInvalidJson().value],
    [5, task05ChangeAge()],
    [6, task06BooleanAndNullTypes()],
    [7, task07GradesTotal()],
    [8, task08ProductsAbove50()],
    [9, task09DateObject().toISOString()],
    [10, task10RenderTasks(documentRef?.querySelector("#tasks-list"))],
  ];

  const stringifyResults = [
    [11, task11StringifyUser()],
    [12, task12StringifySkills()],
    [13, task13StoreSettings(globalThis.localStorage)],
    [14, task14HidePassword()],
    [15, task15StringifyDate()],
    [16, task16FunctionIsOmitted()],
    [17, task17PrettyJson()],
    [18, task18InvoiceStringLength()],
    [19, task19RoundTripUser()],
    [20, task20LargeObjectRoundTrip(documentRef?.querySelector("#large-object-output"))],
  ];

  if (documentRef) {
    renderResultCards(documentRef.querySelector("#parse-results"), parseResults);
    renderResultCards(
      documentRef.querySelector("#stringify-results"),
      stringifyResults,
    );
  }

  console.group("JSON Tasks 1-20");
  for (const [number, result] of [...parseResults, ...stringifyResults]) {
    console.log(`Task ${number}:`, result);
  }
  console.groupEnd();
  return { parseResults, stringifyResults };
}

function renderResultCards(target, results) {
  if (!target) return;
  target.replaceChildren();
  for (const [number, result] of results) {
    const card = target.ownerDocument.createElement("article");
    card.className = "result-item";
    const heading = target.ownerDocument.createElement("h3");
    const output = target.ownerDocument.createElement("pre");
    heading.textContent = `المهمة ${number}`;
    output.className = "output";
    output.textContent =
      typeof result === "string" ? result : JSON.stringify(result, null, 2);
    card.append(heading, output);
    target.append(card);
  }
}

function showStatus(message, isError = false) {
  const status = document.querySelector("#api-status");
  if (!status) return;
  status.textContent = message;
  status.style.color = isError ? "#9b1c1c" : "";
}

function setButtonBusy(button, busy) {
  button.disabled = busy;
  button.textContent = busy ? "جارٍ التنفيذ..." : "تنفيذ";
}

async function handleApiTask(button) {
  const number = button.dataset.task;
  setButtonBusy(button, true);
  showStatus(`تنفيذ المهمة ${number}...`);
  try {
    const actions = {
      21: () => task21FetchUserNames(document.querySelector("#users-names")),
      22: () => task22FetchPostTitle(document.querySelector("#post-title")),
      23: () => task23CompletedTodos(document.querySelector("#completed-todos")),
      24: () => task24FirstPhoto(document.querySelector("#first-photo")),
      25: () => task25CreatePost(document.querySelector("#post-result")),
      26: () => task26UserCard(document.querySelector("#user-card")),
      27: () => task27FirstFiveComments(document.querySelector("#comments-list")),
      28: () => task28FetchOnClick(document.querySelector("#raw-json")),
      29: () => task29PrettyApiJson(document.querySelector("#pretty-json")),
      30: () => task30ProductsTable(document.querySelector("#products-table")),
      31: () => task31SafeParse('{"id":1,}', document.querySelector("#json-error")),
      32: async () => {
        searchUsersCache = await task32LoadSearchUsers();
        const input = document.querySelector("#search-input");
        input.disabled = false;
        input.focus();
        renderSearchResults(searchUsersCache);
      },
    };
    const action = actions[number];
    if (!action) throw new Error(`Unknown task ${number}`);
    await action();
    showStatus(`اكتملت المهمة ${number} بنجاح.`);
  } catch (error) {
    console.error(error);
    showStatus(`فشلت المهمة ${number}: ${error.message}`, true);
  } finally {
    setButtonBusy(button, false);
    if (number === "32") button.textContent = "إعادة تحميل البيانات";
  }
}

let searchUsersCache = [];

function renderSearchResults(users) {
  const target = document.querySelector("#search-results");
  renderSimpleList(
    target,
    users.map((user) => `${user.name} - ${user.email}`),
  );
}

function initializeDashboard() {
  const form = document.querySelector("#settings-form");
  if (!form) return;
  const theme = form.elements.theme;
  const language = form.elements.language;
  const output = document.querySelector("#settings-output");
  const loaded = loadDashboardSettings(globalThis.localStorage);
  theme.value = loaded.theme;
  language.value = loaded.language;
  task33SaveDashboardSettings(
    loaded,
    globalThis.localStorage,
    document.documentElement,
  );
  output.textContent = JSON.stringify(loaded, null, 2);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const saved = task33SaveDashboardSettings(
      { theme: theme.value, language: language.value },
      globalThis.localStorage,
      document.documentElement,
    );
    output.textContent = JSON.stringify(saved, null, 2);
  });
}

function initializePage() {
  runCoreSolutions(document);

  document.querySelectorAll("[data-task]").forEach((button) => {
    button.addEventListener("click", () => handleApiTask(button));
  });

  document.querySelector("#search-input")?.addEventListener("input", (event) => {
    renderSearchResults(filterUsers(searchUsersCache, event.target.value));
  });

  document.querySelector("#merge-button")?.addEventListener("click", async () => {
    const remote = await requestJson(ENDPOINTS.user1);
    const local = { role: "student", verified: true };
    document.querySelector("#merge-output").textContent = JSON.stringify(
      task34MergeData(remote, local),
      null,
      2,
    );
  });

  document.querySelector("#chart-button")?.addEventListener("click", async () => {
    const button = document.querySelector("#chart-button");
    button.disabled = true;
    try {
      await task35ApiChart(document.querySelector("#chart"));
    } catch (error) {
      showStatus(`تعذر رسم المخطط: ${error.message}`, true);
    } finally {
      button.disabled = false;
    }
  });

  initializeDashboard();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePage);
  } else {
    initializePage();
  }
}
