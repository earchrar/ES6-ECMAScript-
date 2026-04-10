// Webpack latest version 5 
// const path = require('path');
// module.exports = {
//     entry: "./src/index.js",
//     mode:'production',
//     module:{
//         rules:[
//             {
//                 test: /\.js?$/,
//                 use:'babel-loader',
//                 exclude: /node_modules/,
//             },
//             {
//                 test: /\.css$/i,
//                 use: ["style-loader", "css-loader"],
//             },
//         ],
//     },
//     output: {
//         filename: "bundle.js",
//         path: path.resolve(__dirname, "public"),
//     },
//     devServer: {
//         static: {
//             directory: path.join(__dirname, "public"),// change to public
//         },
//         compress: true,
//         port: 9000,
//     },
// };

// Webpack Modern version (Webpack v5+)
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    mode: "development",

    entry: "./src/index.js",

    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: "babel-loader"
            },
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"]
            }
        ]
    },

    output: {
        filename: "bundle.js",
        path: path.resolve(__dirname, "public"),
        clean: true
    },

    devServer: {
        static: {
            directory: path.join(__dirname, "public"),// change to public
        },
        compress: true,
        port: 9000,
    }
    
};
