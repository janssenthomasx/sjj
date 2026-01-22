/**
 * Module: module_801
 * Original ID: 801
 */

(e, n) => {

    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = {

    checkUserLoginStatus: {

        method: "post",
        url: "v1.0/base",
        description: "check登录状态",
        baseApi: !0
    },
checkUserLicenceStatus: {

    method: "post",
    url: "mtop.homestyler.authority.licence.check3dToolBaseLicence",
    description: "check用户是否工具licence"
},
getUserGrayVersion: {

    method: "post",
    url: "mtop.homestyler.authority.gray.get.global",
    description: "获取用户灰度版本"
},
getUserMemberInfo: {

    method: "post",
    url: "mtop.homestyler.global.authority.benefits.activeMemberScoreInfo",
    description: "获取用户会员信息"
},
resourceConfigs: {

    method: "post",
    url: "mtop.homestyler.global.gscore.resource.query",
    description: "获取资源位配置"
}
}
}
