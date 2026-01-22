/**
 * Module: module_7850
 * Original ID: 7850
 */

e => {

    "use strict";
    e.exports = function(e, t, i, n, s) {

        return e.config = t,
        i  &&  (e.code = i),
        e.request = n,
        e.response = s,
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
