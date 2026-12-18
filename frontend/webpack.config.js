// How the app is built (npm run build) and served in development (npm run dev).
const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = (_env, argv) => {
  const isProduction = argv.mode === "production";

  return {
    // Where webpack starts reading the app.
    entry: "./src/main.tsx",

    // Where the final files go. [contenthash] changes when the content changes,
    // so browsers never keep an old cached version after a deploy.
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: isProduction ? "assets/[name].[contenthash].js" : "assets/[name].js",
      publicPath: "/",
      clean: true,
    },

    // Lets us write `import App from "@/app/App"` without the extension.
    resolve: {
      extensions: [".tsx", ".ts", ".js"],
      alias: { "@": path.resolve(__dirname, "src") },
    },

    // Loaders: how each file type is turned into something the browser understands.
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: "ts-loader",
          exclude: /node_modules/,
        },
        {
          // CSS goes through 3 loaders, applied from right to left:
          // postcss-loader (Tailwind) -> css-loader (resolves @import) -> style-loader (injects into the page).
          test: /\.css$/,
          use: ["style-loader", "css-loader", "postcss-loader"],
        },
      ],
    },

    plugins: [
      // Generates dist/index.html from our template and injects the built scripts.
      new HtmlWebpackPlugin({ template: "./public/index.html" }),
    ],

    // Source maps: errors point to our .tsx lines, not to the bundled output.
    devtool: isProduction ? "source-map" : "eval-source-map",

    devServer: {
      port: 8080,
      // Single-page app: any unknown URL (/login, /profile) returns index.html
      // and React Router decides what to show.
      historyApiFallback: true,
      // Dev proxy: the browser only talks to localhost:8080. Requests to /api
      // are forwarded to Django, so there is one origin and no CORS.
      proxy: [
        {
          context: ["/api"],
          target: "http://127.0.0.1:8000",
        },
      ],
    },
  };
};
