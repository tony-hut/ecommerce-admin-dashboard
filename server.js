import axios from "axios";
import express from "express";

const app = express();
const port = 3000;
const API_URL = "https://fakestoreapi.com";

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

function handleApiError(error, res) {
  if (error.response) {
    console.error("API Error:", error.response.status, error.response.data);
  } else if (error.request) {
    console.error("System Error:", error.message);
  } else {
    console.error("System:", error.message);
  }
  res.status(500).send("Something went wrong");
}

app.get("/", async (req, res) => {
  try {
    const result = await axios.get(API_URL + "/products");
    res.render("index", { products: result.data });
  } catch (error) {
    handleApiError(error, res);
  }
});

app.get("/product/:id", async (req, res) => {
  try {
    const result = await axios.get(API_URL + "/products/" + req.params.id);
    res.render("product", { item: result.data });
  } catch (error) {
    handleApiError(error, res);
  }
});

app.get("/add", (req, res) => {
  res.render("add");
});

app.post("/add", async (req, res) => {
  try {
    const result = await axios.post(API_URL + "/products", req.body);
    console.log(result.data);
    res.redirect("/");
  } catch (error) {
    handleApiError(error, res);
  }
});

app.get("/update/:id", async (req, res) => {
  try {
    const result = await axios.get(API_URL + "/products/" + req.params.id);
    res.render("update", { item: result.data });
  } catch (error) {
    handleApiError(error, res);
  }
});

app.post("/update/:id", async (req, res) => {
  try {
    const result = await axios.put(
      API_URL + "/products/" + req.params.id,
      req.body,
    );
    console.log(result.data);
    res.redirect("/");
  } catch (error) {
    handleApiError(error, res);
  }
});

app.post("/delete/:id", async (req, res) => {
  try {
    const result = await axios.delete(API_URL + "/products/" + req.params.id);
    console.log(result.data);
    res.redirect("/");
  } catch (error) {
    handleApiError(error, res);
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
