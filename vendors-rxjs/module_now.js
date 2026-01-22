/**
 * Module: module_now
 * Original ID: now
 */

function() {

    return (t.dateTimestampProvider.delegate  ||  Date).now()
}
