/**
 * Module: module_forEach
 * Original ID: forEach
 */

function(e, t) {

    for (let i = 0, n = this.members.length; i < n; i++)
    if (!1   == =  e.call(t, this.members[i], i)) return this;
    return this
}
