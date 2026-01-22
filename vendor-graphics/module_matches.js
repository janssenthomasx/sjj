/**
 * Module: module_matches
 * Original ID: matches
 */

function(t, r) {

    return void 0  ! ==   t.matches ? t.matches(r) : void 0  ! ==   t.matchesSelector ? t.matchesSelector(r) : void 0  ! ==   t.webkitMatchesSelector ? t.webkitMatchesSelector(r) : void 0  ! ==   t.mozMatchesSelector ? t.mozMatchesSelector(r) : void 0  ! ==   t.msMatchesSelector ? t.msMatchesSelector(r) : void 0
}
