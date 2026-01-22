/**
 * Module: module_970102
 * Original ID: 970102
 */

e => {

    e.exports = {

        parseURL: function(e, t, n) {

            var a = "res/" + e;
            return /\.(gif|jpg|jpeg|png|svg|SVG|GIF|JPG|PNG)$/.test(e)  &&  (a = n + e),
            ResourceManager.parseURL(a, t)
        },
    logger: function() {

        return log.logger("plugin.CommonUI")
    },
stringStartsWith: function(e, t) {

    return e.slice(0, t.length)   == =  t
}
}
}
