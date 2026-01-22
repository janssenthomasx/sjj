/**
 * Module: module_globals
 * Original ID: globals
 */

function() {

    return [t(),
        "(function(root) {
            ",
            ' "use strict";
            ',
            "",
            indent2(A),
            "",
            indent2("root." + options.exportVar + " = " + e() + ";
            "),
            "
        })(this);
    ",
    ""].join("\n")
}
