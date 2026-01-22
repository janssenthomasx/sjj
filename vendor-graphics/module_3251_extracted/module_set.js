/**
 * Module: module_set
 * Original ID: set
 */

function(t, r, e) {

    var n,
    i = this.cache(t);
    if ("string"  ==  typeof r) i[b.camelCase(r)] = e;
    else
    for (n in r) i[b.camelCase(n)] = r[n];
    return i
}
