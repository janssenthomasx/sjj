/**
 * Module: module_amd
 * Original ID: amd
 */

function() {

    var g = objects.values(options.dependencies),
    I = objects.keys(options.dependencies),
    i = "[" + arrays.map(g, (function(A) {

            return '"' + js.stringEscape(A) + '"'
        })).join(", ") + "]",
o = I.join(", ");
return [t(),
    "define(" + i + ", function(" + o + ") {
        ",
        ' "use strict";
        ',
        "",
        indent2(A),
        "",
        indent2("return " + e() + ";
        "),
        "
    });
",
""].join("\n")
}
