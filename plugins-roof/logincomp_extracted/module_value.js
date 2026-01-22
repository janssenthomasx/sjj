/**
 * Module: module_value
 * Original ID: value
 */

function() {

    var e = this;
    NWTK.mtop.User.getEnterpriseInfo().then((function(t) {

        t  &&  t.data  &&  t.ret[0].includes("SUCCESS")  &&  e.setState({

            enterpriseInfo: t.data
        })
}))
}
