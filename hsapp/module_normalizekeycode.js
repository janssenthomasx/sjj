/**
 * Module: module_normalizeKeyCode
 * Original ID: normalizeKeyCode
 */

function(e) {

    return Qe.isGECKO() ? et.normalizeGeckoKeyCode(e) : Qe.isMAC()  &&  Qe.isWEBKIT() ? et.normalizeMacWebKitKeyCode(e) : e
}
