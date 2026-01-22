/**
 * Module: module_935
 * Original ID: 935
 */

e => {

    e.exports = function(e, n) {

        if (n.styleSheet) n.styleSheet.cssText = e;
        else {

            for (; n.firstChild;) n.removeChild(n.firstChild);
            n.appendChild(document.createTextNode(e))
        }
}
}
