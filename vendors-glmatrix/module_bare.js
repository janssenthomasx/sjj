/**
 * Module: module_bare
 * Original ID: bare
 */

function() {

    return [t(),
        "(function() {
            ",
            ' "use strict";
            ',
            "",
            indent2(A),
            "",
            indent2("return " + e() + ";
            "),
            "
        })()"].join("\n")
}
