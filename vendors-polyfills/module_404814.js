/**
 * Module: module_404814
 * Original ID: 404814
 */

e => {

    "use strict";
    e.exports = function(e, n, t, r, a) {

        return e.config = n,
        t  &&  (e.code = t),
        e.request = r,
        e.response = a,
        e.isAxiosError = !0,
        e.toJSON = function() {

            return {

                message: this.message,
                name: this.name,
                description: this.description,
                number: this.number,
                fileName: this.fileName,
                lineNumber: this.lineNumber,
                columnNumber: this.columnNumber,
                stack: this.stack,
                config: this.config,
                code: this.code
            }
    },
e
}
}
