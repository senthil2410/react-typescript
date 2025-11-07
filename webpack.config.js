import path from "path"
import HtmlWebpackPlugin from "html-webpack-plugin";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  entry: "./src/index.tsx",

  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
    publicPath: "/",
  },

  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
      {
        test: /\.css$/,
        exclude: /\.module\.css$/,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.module\.css$/,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: { modules: true },
          },
        ],
      },
      {
        test: /\.(png|jpg|jpeg|svg)$/i,
        type: "asset/resource",
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./public/index.html"),
    }),
  ],

  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx"],
    alias: {
    "@components": path.resolve(__dirname, "src/components"),
    "@pages":path.resolve(__dirname,"src/pages"),
    "@utils":path.resolve(__dirname,"src/utils"),
    "@types":path.resolve(__dirname,"src/types"),
    "@services": path.resolve(__dirname,"src/services"),
    "@slice":path.resolve(__dirname,"src/slice"),
    "@hooks":path.resolve(__dirname,"src/hooks"),
    "@layouts":path.resolve(__dirname,"src/layouts")
  },
},


  devServer: {
    historyApiFallback: true,
    port: 3001,
    static: {
      directory: path.join(__dirname, "public"),
    },
    open: true,
  },

  mode: "development",
};
