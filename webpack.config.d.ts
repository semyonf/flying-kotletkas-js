export let entry: string;
export namespace externals {
    let three: string;
}
export namespace module {
    let rules: {
        test: RegExp;
        use: string;
        exclude: RegExp;
    }[];
}
export namespace resolve {
    let extensions: string[];
}
export namespace output {
    let library: string;
    let libraryExport: string;
    let libraryTarget: string;
    let filename: string;
    let path: string;
}
//# sourceMappingURL=webpack.config.d.ts.map