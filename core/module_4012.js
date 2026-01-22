/**
 * Module: module_4012
 * Original ID: 4012
 */

e => {

    e.exports = function (e) {

        try {

            return {

                error: !1,
                value: e()
            }
    } catch (e) {

    return {

        error: !0,
        value: e
    }
}
}
}
