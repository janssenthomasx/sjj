/**
 * Module: module_value
 * Original ID: value
 */

function(e, t) {

    var n = this
    ,
    r = this._selectStream(e);
    return (0,
    i.iif)((function() {

        return Number.isInteger(t)  &&  n._historySettings.has(e)
    }
), this._getStreamWithSlicedHistory(e, t), r.asObservable())
}
