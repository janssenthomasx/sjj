/**
 * Module: ComplementTypeHelper
 * Original ID: 929129
 * Exports: ComplementTypeHelper, EntityTypeChecker, IgnoreBoxUtil, TypeConfigs, CeilingLightWithBedConfigs, TVBenchConfigs, TVOnTheTopOfOtherConfigs, ShowerConfigs, ShowerRoomConfigs, BathtubConfigs, CurtainConfigs, ArmoireConfigs, SofaConfigs, EntityType
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ComplementTypeHelper = t.EntityTypeChecker = t.IgnoreBoxUtil = t.defaultRuleConfig = t.groupRules = t.TypeConfigs = t.CeilingLightWithBedConfigs = t.TVBenchConfigs = t.TVOnTheTopOfOtherConfigs = t.ShowerConfigs = t.ShowerRoomConfigs = t.BathtubConfigs = t.CurtainConfigs = t.ArmoireConfigs = t.SofaConfigs = t.EntityType = void 0,
t.createEntityTypes = l,
t.getEntityTypesByConfigs = d;
const o = n(815362),
r = n(225692),
a = n(288839),
i = n(305014),
s = n(223720);
class c {

    static createByCo(e) {

        return new c(e.categories, e.contentType.getTypeString())
    }
constructor(e, t) {

    this.category = e ? e[0] : void 0,
    this.contentType = t
}
isValid() {

    return !!this.category  ||  !!this.contentType
}
isSame(e, t = !1) {

    if (this.isValid()) {

        if (t) return this.category   == =  e.category  &&  this.contentType   == =  e.contentType;
        if (this.category  &&  this.contentType) return this.category   == =  e.category  &&  this.contentType   == =  e.contentType;
        if (this.category) return this.category   == =  e.category;
        if (this.contentType) return this.contentType   == =  e.contentType
    }
return !1
}
}

function l(e) {

    return e.map((e => new c([e.category], e.contentType)))
}

function d(e) {

    return Object.values(e).reduce(((e, t) => e.concat(t)), [])
}
t.EntityType = c,
t.SofaConfigs = {

    sofaSingle: l([{

            category: "c2dcb449-4729-4cfe-9e38-1fc1453211a5"
        }, {

        category: "182f769f-981f-4a8e-9aef-7efe9917cf19"
    }, {

    category: "cb8152d7-710f-4b4d-9ced-9a979899fc62"
}, {

contentType: "sofa/ottoman"
}]),
sofaMultiple: l([{

        category: "a5af8349-bd50-46aa-b97a-2940125aafae"
    }, {

    category: "d2a64592-caa7-4ab1-877e-561323315774"
}, {

category: "81780f40-fa53-41c3-8579-65706f4ad50d"
}, {

category: "60bfe515-9648-4ed1-873f-0b5243b55dff"
}, {

category: "8af2ca69-29dd-48b7-bece-8550ce5cc20d"
}]),
sofaLShape: l([{

        category: "58b818d4-2750-4ed9-bcde-59fb7c351769"
    }]),
sofaUShape: l([{

        category: "ad3a29e8-8c78-449c-83be-751954a0837a"
    }])
},
t.ArmoireConfigs = {

    armoireGeneric: l([{

            category: "2dd2368f-a3eb-43c2-8a6b-d585cd19d9a6"
        }, {

        category: "1d3ef10c-d00b-43bb-9925-d2af69d43bb1"
    }, {

    category: "8f5ae4c1-4b6f-4f89-a09d-fc481a0765d9"
}]),
armoireSide: l([{

        category: "ce4d79f2-546b-46c3-97b5-7c69c2137780"
    }, {

    category: "a76de286-1ce2-4c63-ae84-0201e1c68015"
}]),
armoireCorner: l([{

        category: "2bce7083-bfb7-4a1d-88b4-807c553e8835"
    }, {

    category: "49fc7610-1137-43ec-998f-a96ad9cd521d"
}, {

category: "7cbebcf3-6b9d-4876-8aec-18dceb8c6eba"
}, {

category: "b7382eff-e09c-40a6-804c-2b1f662b620d"
}, {

category: "67f6f2b5-2e90-4c64-aa83-218a7cb67c09"
}, {

category: "11bcfb70-bc1f-4252-a056-d5079e30d0a7"
}, {

category: "922b9d6b-592a-4117-bafe-f4cb4de38590"
}, {

category: "7a1be1af-47f4-4c96-95a5-8ec92b04e7ed"
}, {

category: "ad0a8ffc-cb3d-4464-b999-55bdc76e2370"
}]),
armoireUnClassified: l([{

        category: "0b71b677-e56e-4f5e-8e71-e675ea9a786b"
    }, {

    category: "9e33036f-777c-4ef2-b7ea-e4189f1bf107"
}, {

category: "ca571dee-a41f-4289-a191-25007d4d5c37"
}, {

category: "28be6967-7122-4101-82c8-88f0daadaa5c"
}, {

category: "14d0d6c8-6857-4bbf-8c4a-26bf6c25c968"
}, {

category: "41115241-95b4-4805-8c82-b1651990407b"
}, {

category: "c3df3303-d48b-49f9-a9db-1c60f3d46964"
}, {

category: "1462419b-2462-4632-aaaa-246285c9c07f"
}, {

category: "76ed61b1-acb6-4ca3-80b1-5a4d467f7ecd"
}, {

category: "419932bc-92f1-4d3b-94b0-fa0f1b3a5a8f"
}, {

category: "4c28f7eb-b2dc-4129-80e1-edcb11acb485"
}, {

category: "6d68a065-1a16-49e8-a878-4ca1593fd1ff"
}, {

category: "492bec8e-d912-40ab-ad86-28d471af004e"
}, {

category: "792e4073-62a6-4f2c-9497-6ef167fd9792"
}, {

category: "72efcf34-ea1e-4148-902c-9f43178e9a9b"
}, {

category: "1d92de0b-4ed4-41e6-a45f-22f8a12ce17b"
}, {

category: "c36cc781-8d4f-496e-a10c-2a19d96317f3"
}, {

category: "c01efc22-3450-42da-9954-da821dd65f33"
}])
},
t.CurtainConfigs = {

    curtainGeneric: l([{

            category: "53684559-db2b-4112-9e33-8f07e7625a09"
        }, {

        category: "d156b1d8-8891-4452-b685-41305ca80864"
    }, {

    category: "122080c4-4e22-4eb5-bde2-13bb1318fd16"
}, {

category: "4702bf26-e6f4-48cf-9b6f-dd80c3c58da4"
}]),
curtainSingle: l([{

        category: "6c430954-80d4-4f4b-928c-da31f256b5ee"
    }])
},
t.BathtubConfigs = [{

        category: "49d4a12a-dade-4ea1-bb97-68139ccac840"
    }],
t.ShowerRoomConfigs = [{

        category: "0f3cda03-e5ce-45ce-8205-777c88e04d4f"
    },
{

    contentType: "shower/wall-attached shower room"
},
{

    contentType: "shower/floor based shower room"
}],
t.ShowerConfigs = {

    showerHead: l([{

            contentType: "shower/ceiling-attached shower head"
        }, {

        contentType: "shower/wall-attached shower head"
    }, {

    category: "da611a1c-3e16-427a-aaf4-11a9ca12c5fe"
}]),
showerRegion: l([...t.ShowerRoomConfigs, ...t.BathtubConfigs])
},
t.TVOnTheTopOfOtherConfigs = l([{

        category: "438a813a-502e-4376-893d-eac6523e1ca7"
    }, {

    category: "c3043153-47e2-4aaa-b046-0eb60860a463"
}]),
t.TVBenchConfigs = l([{

        category: "77dcb397-256e-4d0f-95d1-e1f4b2bf1317"
    }, {

    category: "a1804c08-fbdc-4696-9c38-3d3b143c1b02"
}]),
t.CeilingLightWithBedConfigs = l([{

        category: "e7a0801e-7abd-4634-b3bc-8777342d124e"
    }]);
const u = l([{

        category: "9161c9e8-49e8-48bd-9ee8-0c75dd267413"
    }, {

    category: "be0ae0e8-8a7c-4d85-9d33-ea0d0e6d2a1d"
}, {

category: "15fc9ef6-d7ab-4b85-8734-c1b0c0754bb2"
}, {

category: "c280a0a3-4a30-4683-8f8d-f55da3f7b53a",
contentType: "table/dinning set"
}]),
h = l([{

        category: "19242f09-0e3a-4aba-a8f8-48d51a552555"
    }, {

    category: "5c76d84c-aa8c-4bb8-88fc-cbf8da81be71"
}, {

category: "ed304158-1586-456c-ae38-de9674edd90f"
}, {

category: "9e3580ed-915c-4851-8564-cd869c402983",
contentType: "table/table"
}, {

category: "04d432a0-c37a-4a14-8d27-1820a286e702"
}]),
f = l([{

        category: "dfc5d08b-cd8d-41e0-8f74-13dbb125e321"
    }, {

    category: "469c4481-d969-416f-8796-988cc28ca9c3"
}]),
g = l([{

        category: "20cffbc8-c1b6-4bab-b279-cd07d0e1c493"
    }, {

    category: "eb46f5dc-f3e8-43f6-9cc4-f1bf45d44887"
}, {

category: "f82c8374-c11d-4b50-b812-f636840ae94c"
}]);
t.TypeConfigs = {

    bed: l([{

            category: "3fdc70e6-c2b2-41db-bfe9-b43eb3ccdc4a"
        }, {

        category: "24670bf9-9c9f-41ae-b190-f5f65eab4ddb"
    }, {

    category: "41ac92b5-5f88-46d0-a59a-e1ed31739154"
}, {

category: "bb8b2c7e-cc9e-4e4e-a208-d76cb1dd6e11"
}, {

category: "8f58f84c-1424-4aaf-aef5-62ae1da722ab"
}, {

category: "e5118969-c2ae-494a-b63c-a80b0a6c163d"
}, {

category: "4909c460-b0f0-4cd1-af59-4898c310f3f5"
}, {

category: "cc650fc9-02f3-47b0-b86e-1a2430c07059"
}, {

category: "068b6f3a-95e7-4515-b0f2-15568008e3dc"
}, {

category: "df5ff4d8-0524-42e5-beed-73ea20ac706f"
}, {

category: "6846f3f3-5e2c-465a-b1fc-f04b667626ef"
}, {

category: "366814a5-60f2-4b79-a741-69f4a03a1f37"
}, {

category: "3bc97072-8bf6-4a96-a2a9-ea3f16c711bb"
}, {

category: "0e544b85-dd5f-49d7-a569-768ff4c1bba1"
}, {

category: "be091a0d-4204-4072-909b-0846276cc265"
}, {

contentType: "accessory/bedding"
}]),
bedSide: l([{

        category: "89404b8a-5bb6-42cf-95fa-73c9bfba4c97"
    }]),
...t.ArmoireConfigs,
tv: [...t.TVBenchConfigs,
    ...t.TVOnTheTopOfOtherConfigs],
table: [...u,
    ...h,
    ...f,
    ...g],
secondaryTable: l([{

        category: "9eaee326-16c4-4244-87d5-38e7b57a4e38"
    }, {

    category: "1c76e5ab-df3a-4334-aed3-64b8ed7d39fb"
}, {

category: "03999881-7cd8-4fe8-9445-5a7b636ff7c1"
}, {

category: "e9839521-1e30-489f-ab81-2e101c6900b1"
}, {

category: "8d3ac449-fb6a-4a58-aaa9-c1c909adfecf"
}, {

category: "5ad47fd2-b143-4af2-9961-e88a57b4a337"
}, {

category: "e3b9dbdf-8fd6-4754-b2a2-3fa63c3ab61c"
}, {

category: "2260695d-c2a1-4a08-a06c-b3be36a4e5d1"
}]),
...t.SofaConfigs,
chair: l([{

        category: "6b1f9a31-9363-4e63-ae8d-28b5277aebf0"
    }, {

    category: "150d721b-609a-436c-be47-bb2cf2bfb30c"
}, {

category: "5f38bce6-8bd2-4d41-bdbc-e76cbc87d309"
}, {

category: "509c9c2e-90ba-46f5-88ec-ad78e228a744"
}, {

category: "f2c08afc-68c8-42a7-b62c-1b648f87edba"
}, {

category: "126722b5-f356-467f-8c8c-814bb0a20f05"
}, {

category: "23f59e7f-c74d-42a6-9ce1-098174e26d78"
}, {

category: "60f05ae9-077f-4b52-905d-31fb5a4d5998"
}, {

category: "30c7fefc-a32e-48e1-9458-dfab61595dc7"
}, {

category: "6f6caf36-5e5d-49d9-ba50-b76aaee86073"
}, {

category: "1de7612f-f4a9-4d48-9542-a3310a713433"
}, {

category: "ca5d3593-70ff-4383-b98f-9230fdceae5d"
}, {

category: "25dedc25-ce06-4f0a-a05f-58232ba34eaa"
}, {

category: "6c5f2c82-db0c-403b-8fa4-1dec57e527a8"
}, {

category: "f0f160bf-8267-4cad-a0f0-9da517a1ae8f"
}, {

category: "955a9edf-0696-4f00-9b16-9ffc7f918b91"
}, {

category: "1c1177a0-01db-40d5-830c-5f320a72e637"
}, {

category: "d20c2753-6f78-4db3-b371-7ceae2ee0341"
}, {

category: "5b4dc4ea-d84e-4b21-8cec-f2d090c61275"
}, {

category: "b9d59598-5e32-4305-adf5-6147182f784b"
}, {

category: "1a620859-3fda-444c-965f-e3d6893611a8"
}, {

category: "dddf7d67-6277-4fd6-8fc1-7738295f9824"
}, {

category: "d6bba626-68d1-4bd7-a32a-bd21457e54a0"
}, {

category: "79578789-4421-432e-a55a-ab214444e7fc",
contentType: "medical care/wheel chair"
}]),
...t.CurtainConfigs,
rug: l([{

        category: "cabb5091-b54f-4fe9-b990-a7ac1b1b2803"
    }, {

    category: "d25fee7d-bec0-4803-beef-a25f8b128c86"
}]),
clothes: l([{

        category: "e1f5c160-05b6-43ef-86b0-6c89062acf41"
    }, {

    category: "a4cfbdc0-0113-46d6-a14a-60bc976ba931"
}, {

category: "2051ff82-94e8-4320-bafb-846a333f8ddf"
}, {

category: "ebb4b481-2ed5-4840-9127-397c0ea5fb51"
}, {

category: "d9152d12-53ed-441b-9ce5-fed409d07e5c"
}, {

category: "3d811ac2-3098-44a4-9ec0-746120e73015"
}]),
floorLight: l([{

        category: "f534e29f-904b-4000-ad45-fcb7869c99b6"
    }]),
socket: l([{

        category: "62ef5a48-a0ab-4fe4-bca0-1af20cf97faa"
    }, {

    category: "a15bff53-8250-4824-98f0-398faf7ef76c"
}, {

category: "50aa2b8c-b922-4365-a863-4208a39d7c6b"
}, {

category: "7618454a-1722-409b-be30-83df9b66d8c8"
}, {

category: "b42cac9f-9136-4dbd-a425-a4447d593c31"
}, {

category: "7f0c7fbf-cc19-4267-8712-e198c7ecb78b"
}, {

category: "d435d2e1-0534-443c-a422-70477dfcd255"
}, {

category: "e7792aca-1e65-439c-8b58-6cdc7a323a78"
}, {

category: "c03ef4f2-51b3-4af8-ba61-4e1f45ef3879"
}, {

category: "8255995a-08e3-4cc1-9910-c4c5c13dfb47"
}, {

category: "1395132f-a086-482a-8c04-15ea773fcd6e"
}, {

category: "32bc67ad-cd77-4b95-a31b-fcfa2b8037c5"
}, {

category: "338f6e5e-d843-42f5-a84b-79b4dcd71d7e"
}, {

category: "e525ab62-4204-4575-90fc-53c39987f019"
}, {

category: "70ca2232-f5ad-4daf-bbaa-d34f958e6857"
}, {

category: "d4db182d-7f4d-4138-b105-9fb3fb3e4c2b"
}, {

category: "15438196-8a56-4229-948d-0d7b5bcd812e"
}, {

category: "174aaa46-25d6-4eaf-a583-99354c3bd753"
}, {

category: "ee0656ff-882a-4edd-9755-59104de3598c"
}, {

category: "8ade0fb8-2a80-4827-8587-76e96cbe060b"
}, {

category: "55194972-3f23-4f5e-ac44-3562511b85da"
}, {

category: "8bdf4752-afb0-4194-bef0-5e9a13824d6c"
}, {

category: "70200c09-4aa1-4cc0-acaf-553ee5648dcd"
}, {

category: "efebf56d-92b8-40a9-8027-a5545f8fdbc0"
}, {

category: "0b278e8b-9aa9-4c61-8096-0b3831a7c786"
}, {

category: "c34f9c74-ebfa-447c-9578-31c3a7c82ff5"
}, {

category: "36cc70a8-5ff4-42e6-866c-0dd6c31e1e2a"
}, {

category: "f77b238e-01af-4343-ba72-00a1319c8c2a"
}, {

category: "be11e043-8b5b-47ab-8efd-c398197625c1"
}, {

category: "c7322f3f-797e-42fd-be92-2f9c164de4ac"
}, {

category: "fda59f1e-2465-494b-a0be-a414fd31ee6d"
}, {

category: "53920fc5-f5e3-4338-a07a-c0741b670bea"
}]),
wallAttached: l([{

        contentType: "accessory/accessory - wall-attached"
    }, {

    contentType: "art/art - wall-attached"
}, {

contentType: "accessory/clock - wall-attached"
}, {

contentType: "mirror/wall-attached mirror"
}, {

contentType: "lighting/wall lamp"
}]),
backgroundWall: l([{

        contentType: "build element/background wall"
    }, {

    contentType: "build element/wainscot"
}]),
toilet: l([{

        category: "35ecf86f-7794-4e95-a411-5972f8b220de"
    }, {

    category: "c57f8db6-a107-48f6-b121-0aecc339472b"
}, {

category: "087cf1ce-df43-478f-842e-fe3199822ac6"
}, {

category: "323958bf-973b-4f7d-bffe-be8a1e13887a"
}, {

category: "85e8e2b0-f122-4514-a10a-e030d59281bf"
}, {

category: "f3437c7b-e0f5-4f9d-b2ff-b9990f0a3be6"
}, {

category: "8b949bad-f1d0-45f3-9f83-e0339868393f"
}, {

category: "c05cf47b-f5da-4c42-a4a0-84157e092eb2"
}]),
toiletWallAttacned: l([{

        contentType: "accessory/bathroom accessory - wall-attached"
    }]),
...t.ShowerConfigs,
showerScreen: l([{

        contentType: "shower/shower screen"
    }]),
showerWallAttacned: l([{

        contentType: "accessory/bathroom accessory - wall-attached"
    }]),
basin: l([{

        category: "87de0e2d-8542-4f5d-bb37-5726dbee695b"
    }, {

    category: "bb477a34-dd3c-4f55-bdde-ce371d3c9bce"
}, {

category: "2c5b5b49-6448-4e46-8a24-3c69b589e8e4"
}, {

category: "2bbd9c7f-d842-499a-b4c0-07f22ff029c0"
}, {

category: "37c714c0-2428-43ca-b487-2c34af4819fc"
}, {

category: "ae547370-7cd1-426d-8587-6b8f17d63ac6"
}, {

category: "788625f2-f9c6-423b-a799-a49aa8412b18"
}, {

category: "64880d8a-9a44-4d0e-b704-e29903b718da"
}, {

category: "4a3180da-4bba-448a-a666-e5bda590fcf4"
}]),
washer: l([{

        category: "f8e77f0a-068d-457f-9783-121ebb3ec821"
    }, {

    category: "46ec7594-e12e-488d-8421-626f1e78709a"
}]),
plants: l([{

        category: "c352426b-2cfd-4855-a75a-50014e437832"
    }, {

    category: "7126c163-836c-4fcd-be09-e612a06a2649"
}, {

category: "f168f93c-351e-4224-aa36-b08441933739"
}, {

category: "9647e1cb-dbbe-4d82-aa8e-68c393e77eb8"
}]),
ceilingAttached: [...t.CeilingLightWithBedConfigs,
    ...l([{

            category: "2374eec6-a564-4f13-ba49-df54fe5b01f5"
        }, {

        category: "86ac041a-26e3-4843-bc21-26d91b13c6a3"
    }, {

    category: "62bc9ca0-497d-4c5e-b274-74a60fe7c9c8"
}, {

category: "6260c70b-3149-4830-8626-7ae97706faf5"
}, {

category: "9fd96fd1-fd18-4403-8759-a889199799a3"
}])],
buildColumn: l([{

        contentType: "build element/column"
    }])
};
const p = [...d(t.CurtainConfigs),
    ...t.TypeConfigs.rug,
    ...t.TypeConfigs.showerScreen,
    ...t.TypeConfigs.buildColumn];

function y(e, t, n) {

    const o = {
    };
return e.forEach(((e, r) => {

    o[e] = {

        ...n,
        type: e,
        mainContentTypes: t[r]
    }
})),
o
}
t.groupRules = {

    [a.RegionType.Bed]: {

        type: a.RegionType.Bed,
        mainContentTypes: t.TypeConfigs.bed,
        mainOffsetDistance: .5,
        relatedContentTypes: [{

                types: t.TypeConfigs.bedSide,
                compareOffset: !0,
                offsetDistance: .1
            },
        {

            types: t.TypeConfigs.wallAttached,
            compareOffset: !0,
            compareMainOnly: !0,
            sameRotationAsMainOnly: !0
        },
    {

        types: t.TypeConfigs.backgroundWall,
        compareMainOnly: !0,
        sameRotationAsMainOnly: !0
    },
{

    types: t.TypeConfigs.floorLight,
    compareOffset: !0
},
{

    types: t.CeilingLightWithBedConfigs
}],
disrelatedContentTypes: [...p,
    ...t.SofaConfigs.sofaMultiple,
    ...t.SofaConfigs.sofaLShape,
    ...t.SofaConfigs.sofaUShape,
    ...t.TypeConfigs.sofaSingle,
    ...t.TypeConfigs.chair,
    ...t.TypeConfigs.table,
    ...t.TypeConfigs.secondaryTable]
},
[a.RegionType.Rug]: {

    type: a.RegionType.Rug,
    mainContentTypes: t.TypeConfigs.rug,
    selfOnly: !0,
    relatedContentTypes: [],
    disrelatedContentTypes: []
},
...y([a.RegionType.ArmoireGeneric, a.RegionType.ArmoireSide, a.RegionType.ArmoireCorner, a.RegionType.ArmoireUnClassified], [t.ArmoireConfigs.armoireGeneric, t.ArmoireConfigs.armoireSide, t.ArmoireConfigs.armoireCorner, t.ArmoireConfigs.armoireUnClassified], {

    relatedContentTypes: [],
    disrelatedContentTypes: [...p, ...t.SofaConfigs.sofaSingle, ...t.TypeConfigs.chair, ...t.TypeConfigs.secondaryTable, ...t.TypeConfigs.backgroundWall],
    relatedInSelfOnly: !0
}),
[a.RegionType.TV]: {

    type: a.RegionType.TV,
    mainContentTypes: t.TypeConfigs.tv,
    mainOffsetDistance: .5,
    relatedContentTypes: [{

            types: t.TypeConfigs.wallAttached,
            compareMainOnly: !0
        },
    {

        types: t.TypeConfigs.backgroundWall,
        compareMainOnly: !0,
        sameRotationAsMainOnly: !0
    },
{

    types: t.TypeConfigs.socket,
    compareOffset: !0
}],
disrelatedContentTypes: p
},
[a.BaseRegionType.Table]: {

    type: a.BaseRegionType.Table,
    mainContentTypes: t.TypeConfigs.table,
    mainOffsetDistance: .4,
    relatedContentTypes: [{

            types: t.TypeConfigs.chair,
            offsetDistance: .1,
            compareOffset: !0
        }],
disrelatedContentTypes: [...p,
    ...t.TypeConfigs.backgroundWall,
    ...t.TypeConfigs.bed]
},
...y([a.RegionType.CurtainGeneric, a.RegionType.CurtainSingle], [t.CurtainConfigs.curtainGeneric, t.CurtainConfigs.curtainSingle], {

    mainRelatedSelfBySameHostOnly: !0,
    relatedContentTypes: [],
    disrelatedContentTypes: []
}),
[a.RegionType.BackgroundWall]: {

    type: a.RegionType.BackgroundWall,
    mainContentTypes: t.TypeConfigs.backgroundWall,
    mainOffsetDistance: .1,
    ignoreNotRelated: !0,
    ignoreDifferentRotation: !0,
    relatedContentTypes: [{

            types: t.TypeConfigs.wallAttached
        }],
disrelatedContentTypes: p
},
...y([a.RegionType.SofaMultiple, a.RegionType.SofaLShape, a.RegionType.SofaUShape], [t.SofaConfigs.sofaMultiple, t.SofaConfigs.sofaLShape, t.SofaConfigs.sofaUShape], {

    mainOffsetDistance: .5,
    relatedContentTypes: [{

            types: t.TypeConfigs.secondaryTable,
            compareOffset: !0,
            offsetDistance: .2
        }, {

        types: t.TypeConfigs.chair,
        compareOffset: !0
    }, {

    types: t.TypeConfigs.floorLight,
    compareOffset: !0
}, {

types: t.TypeConfigs.plants,
compareOffset: !0
}, {

types: t.TypeConfigs.backgroundWall,
compareMainOnly: !0,
sameRotationAsMainOnly: !0
}],
disrelatedContentTypes: p
}),
[a.RegionType.SofaSingle]: {

    type: a.RegionType.SofaSingle,
    mainContentTypes: [],
    relatedContentTypes: [{

            types: t.SofaConfigs.sofaSingle,
            compareOffset: !0,
            offsetDistance: .2
        },
    {

        types: t.TypeConfigs.secondaryTable,
        compareOffset: !0,
        offsetDistance: .2
    },
{

    types: t.TypeConfigs.floorLight,
    compareOffset: !0
},
{

    types: t.TypeConfigs.plants,
    compareOffset: !0
}],
disrelatedContentTypes: [...p,
    ...t.TypeConfigs.backgroundWall]
},
[a.RegionType.Drinking]: {

    type: a.RegionType.Drinking,
    mainContentTypes: [],
    relatedContentTypes: [{

            types: t.TypeConfigs.secondaryTable,
            compareOffset: !0,
            offsetDistance: .4
        },
    {

        types: t.TypeConfigs.chair,
        offsetDistance: .1,
        compareOffset: !0
    }],
disrelatedContentTypes: [...p,
    ...t.TypeConfigs.backgroundWall]
},
[a.RegionType.Toilet]: {

    type: a.RegionType.Toilet,
    mainContentTypes: t.TypeConfigs.toilet,
    mainOffsetDistance: .3,
    relatedContentTypes: [{

            types: t.TypeConfigs.toiletWallAttacned,
            compareOffset: !0
        },
    {

        types: t.TypeConfigs.backgroundWall,
        compareMainOnly: !0,
        sameRotationAsMainOnly: !0
    }],
disrelatedContentTypes: p
},
[a.RegionType.ShowerHead]: {

    type: a.RegionType.ShowerHead,
    mainContentTypes: t.ShowerConfigs.showerHead,
    selfOnly: !0,
    relatedContentTypes: [],
    disrelatedContentTypes: []
},
...y([a.RegionType.ShowerRegion, a.RegionType.ShowerScreen], [t.ShowerConfigs.showerRegion, t.TypeConfigs.showerScreen], {

    relatedContentTypes: [],
    disrelatedContentTypes: [...p, ...t.TypeConfigs.backgroundWall]
}),
[a.RegionType.Basin]: {

    type: a.RegionType.Basin,
    mainContentTypes: t.TypeConfigs.basin,
    relatedContentTypes: [{

            types: t.TypeConfigs.backgroundWall,
            compareMainOnly: !0,
            sameRotationAsMainOnly: !0
        }],
disrelatedContentTypes: p
},
[a.RegionType.Washer]: {

    type: a.RegionType.Washer,
    mainContentTypes: t.TypeConfigs.washer,
    relatedContentTypes: [{

            types: t.TypeConfigs.backgroundWall,
            compareMainOnly: !0,
            sameRotationAsMainOnly: !0
        }],
disrelatedContentTypes: p
}
},
t.defaultRuleConfig = {

    type: a.RegionType.UnClassified,
    mainContentTypes: [],
    relatedContentTypes: [],
    disrelatedContentTypes: p
};
class m {

    static _getBedGroupDetailInfo(e) {

        if (e instanceof r.ContentGroupConstraintObject  &&  e.groupType   == =  a.RegionType.Bed) {

            const t = m.getSpecialIgnoreTypes().find((t => t.groupType   == =  e.groupType));
            if (t) {

                const n = e.children.filter((e => {

                    const n = c.createByCo(e);
                    return t.children.some((e => e.types.some((e => e.isSame(n)))))
                }));
            if (n.length > 0) {

                const t = (e.targetContent  ||  e.content).outline.map((e => new o.Vector2(e))),
                r = new o.Line2d({

                    x: (t[0].x + t[1].x) / 2,
                    y: (t[0].y + t[1].y) / 2
                }, {

                x: (t[2].x + t[3].x) / 2,
                y: (t[2].y + t[3].y) / 2
            }),
        a = [],
        i = [];
        return n.forEach((e => {

            const t = (e.targetContent  ||  e.content).outline.map((e => new o.Vector2(e))),
            n = r.side(new o.Vector2((t[0].x + t[2].x) / 2, (t[0].y + t[2].y) / 2), 1e-6);
            1   == =  n ? a.push(e.id) : -1   == =  n  &&  i.push(e.id)
        })),
    {

        left: a,
        right: i
    }
}
}
}
}
static getNotIgnoreBoxMemberIdxs(e, t) {

    let n = [];
    const o = m.getSpecialIgnoreTypes().find((t => t.groupType   == =  e.groupType));
    if (o ? (n.push(0), e.children.slice(1).forEach(((e, t) => {

        const r = c.createByCo(e);
        o.children.some((e => e.types.some((e => e.isSame(r)))))  &&  n.push(t + 1)
    }))) : e.children.forEach(((e, t) => {

    const o = c.createByCo(e);
    m.defaultIgnoreTypes.some((e => e.isSame(o)))  ||  n.push(t)
})), t) {

const o = m._getBedGroupDetailInfo(e);
if (o  &&  (o.left.length > 0  ||  o.right.length > 0)) {

    const r = o.left.length > 0,
    a = o.right.length > 0,
    i = m._getBedGroupDetailInfo(t),
    s = i  &&  i.left.length > 0,
    c = i  &&  i.right.length > 0;
    !s  &&  r  &&  e.children.forEach(((e, t) => {

        o.left.some((t => e.id   == =  t))  &&  (n = n.filter((e => t  ! ==   e)))
    })),
!c  &&  a  &&  e.children.forEach(((e, t) => {

    o.right.some((t => e.id   == =  t))  &&  (n = n.filter((e => t  ! ==   e)))
}))
}
}
return 0   == =  n.length  &&  e.children.forEach(((e, t) => {

    n.push(t)
})),
n
}
static isIgnoreByCo(e, t) {

    if (t) {

        const n = m.getSpecialIgnoreTypes().find((e => e.groupType   == =  t));
        if (n) return !n.children.some((t => t.types.some((t => t.isSame(c.createByCo(e))))))
    }
return m.defaultIgnoreTypes.some((t => t.isSame(c.createByCo(e))))
}
static isIgnore(e) {

    return m.defaultIgnoreTypes.some((t => t.isSame(e)))
}
static getNotIgnoreLinks(e, t) {

    const n = m.getSpecialIgnoreTypes().find((t => t.groupType   == =  e));
    return n ? t.filter((e => n.children.some((t => t.types.some((t => t.isSame(c.createByCo(e.co)))))))) : t.filter((e => !m.isIgnoreByCo(e.co)))
}
static getAllIgnoreBoxIds(e, t) {

    const n = [];
    return e.forEach((e => {

        const o = m.getSpecialIgnoreTypes().find((t => t.groupType   == =  e.type));
        o ? e.children.forEach((e => {

            const r = t.find((t => e.id   == =  t.id));
            r  &&  !o.children.some((e => e.types.some((e => e.isSame(new c(r.metadata ? .categories, r.contentType.getTypeString()))))))  &&  n.push(e.id)
        })) : (e.ignoreBox  &&  n.push(e.id), e.children.forEach((e => {

        e.ignoreBox  &&  n.push(e.id)
    })))
})),
n
}
static getSpecialIgnoreTypes() {

    return [{

            groupType: a.RegionType.Toilet,
            children: []
        },
    {

        groupType: a.RegionType.Bed,
        children: [{

                types: t.TypeConfigs.bed,
                weight: 4
            },
        {

            types: t.TypeConfigs.bedSide,
            weight: 3
        }]
},
...[a.RegionType.SofaMultiple,
    a.RegionType.SofaLShape,
    a.RegionType.SofaUShape].map((e => ({

    groupType: e,
    children: [{

            types: [...t.TypeConfigs.sofaMultiple, ...t.TypeConfigs.sofaLShape, ...t.TypeConfigs.sofaUShape],
            weight: 2
        }, {

        types: [...t.TypeConfigs.table, ...t.TypeConfigs.secondaryTable],
        weight: 1
    }]
})))]
}
}
t.IgnoreBoxUtil = m,
m.defaultIgnoreTypes = [...t.TypeConfigs.rug,
    ...t.TypeConfigs.wallAttached,
    ...t.TypeConfigs.socket,
    ...t.TypeConfigs.backgroundWall];
class b {

    static isBed(e, n) {

        return t.TypeConfigs.bed.some((t => t.isSame(new c(e, n))))
    }
static isBedSide(e, n) {

    return t.TypeConfigs.bedSide.some((t => t.isSame(new c(e, n))))
}
static isGenericArmoire(e, n) {

    return t.TypeConfigs.armoireGeneric.some((t => t.isSame(new c(e, n))))
}
static isSideArmoire(e, n) {

    return t.TypeConfigs.armoireSide.some((t => t.isSame(new c(e, n))))
}
static isCornerArmoire(e, n) {

    return t.TypeConfigs.armoireCorner.some((t => t.isSame(new c(e, n))))
}
static isUnClassifiedArmoire(e, n) {

    return t.TypeConfigs.armoireUnClassified.some((t => t.isSame(new c(e, n))))
}
static isArmoire(e, t) {

    return b.isGenericArmoire(e, t)  ||  b.isSideArmoire(e, t)  ||  b.isCornerArmoire(e, t)  ||  b.isUnClassifiedArmoire(e, t)
}
static isTV(e, n) {

    return t.TypeConfigs.tv.some((t => t.isSame(new c(e, n))))
}
static isTable(e, n) {

    return [...t.TypeConfigs.table,
        ...t.TypeConfigs.secondaryTable].some((t => t.isSame(new c(e, n))))
}
static isDiningTable(e, t) {

    return u.some((n => n.isSame(new c(e, t))))
}
static isDeskTable(e, t) {

    return h.some((n => n.isSame(new c(e, t))))
}
static isDresserTable(e, t) {

    return f.some((n => n.isSame(new c(e, t))))
}
static isBarTable(e, t) {

    return g.some((n => n.isSame(new c(e, t))))
}
static isUnknownTable(e, n) {

    return t.TypeConfigs.secondaryTable.some((t => t.isSame(new c(e, n))))
}
static isSingleSofa(e, n) {

    return t.TypeConfigs.sofaSingle.some((t => t.isSame(new c(e, n))))
}
static isMultipleSofa(e, n) {

    return t.TypeConfigs.sofaMultiple.some((t => t.isSame(new c(e, n))))
}
static isLShapeSofa(e, n) {

    return t.TypeConfigs.sofaLShape.some((t => t.isSame(new c(e, n))))
}
static isUShapeSofa(e, n) {

    return t.TypeConfigs.sofaUShape.some((t => t.isSame(new c(e, n))))
}
static isSofa(e, t) {

    return b.isSingleSofa(e, t)  ||  b.isMultipleSofa(e, t)  ||  b.isLShapeSofa(e, t)  ||  b.isUShapeSofa(e, t)
}
static isChair(e, n) {

    return t.TypeConfigs.chair.some((t => t.isSame(new c(e, n))))
}
static isGenericCurtain(e, n) {

    return t.TypeConfigs.curtainGeneric.some((t => t.isSame(new c(e, n))))
}
static isSingleCurtain(e, n) {

    return t.TypeConfigs.curtainSingle.some((t => t.isSame(new c(e, n))))
}
static isCurtain(e, t) {

    return b.isGenericCurtain(e, t)  ||  b.isSingleCurtain(e, t)
}
static isRug(e, n) {

    return t.TypeConfigs.rug.some((t => t.isSame(new c(e, n))))
}
static isClothes(e, n) {

    return t.TypeConfigs.clothes.some((t => t.isSame(new c(e, n))))
}
static isFloorLight(e, n) {

    return t.TypeConfigs.floorLight.some((t => t.isSame(new c(e, n))))
}
static isSocket(e, n) {

    return t.TypeConfigs.socket.some((t => t.isSame(new c(e, n))))
}
static isBackgroundWall(e, n) {

    return t.TypeConfigs.backgroundWall.some((t => t.isSame(new c(e, n))))
}
static isToilet(e, n) {

    return t.TypeConfigs.toilet.some((t => t.isSame(new c(e, n))))
}
static isHeadShower(e, n) {

    return t.TypeConfigs.showerHead.some((t => t.isSame(new c(e, n))))
}
static isRegionShower(e, n) {

    return t.TypeConfigs.showerRegion.some((t => t.isSame(new c(e, n))))
}
static isShower(e, t) {

    return b.isHeadShower(e, t)  ||  b.isRegionShower(e, t)
}
static isShowerScreen(e, n) {

    return t.TypeConfigs.showerScreen.some((t => t.isSame(new c(e, n))))
}
static isBasin(e, n) {

    return t.TypeConfigs.basin.some((t => t.isSame(new c(e, n))))
}
static isWasher(e, n) {

    return t.TypeConfigs.washer.some((t => t.isSame(new c(e, n))))
}
static isPlants(e, n) {

    return t.TypeConfigs.plants.some((t => t.isSame(new c(e, n))))
}
static correctCos(e) {

    e.forEach((e => {

        if (e instanceof r.ContentGroupConstraintObject) {

            const t = e.children[0];
            if (t  &&  e.groupType) {

                const n = b.correctCoType(t, e.groupType);
                e.groupType = n
            }
    }
}))
}
static correctCoType(e, t) {

    if (t   == =  a.RegionType.SofaSingle) {

        const t = e.targetContent  ||  e.content;
        if (t) {

            if (Math.max.call(null, t.XSize, t.YSize) > 2 * Math.min.call(null, t.XSize, t.YSize)) return a.RegionType.SofaMultiple
        }
}
return t
}
static inferringTypeByCo(e) {

    return b.inferringType(e.categories, e.contentType ? .getTypeString())
}
static inferringType(e, t) {

    if (b.isBed(e, t)) return a.RegionType.Bed;
    if (b.isGenericArmoire(e, t)) return a.RegionType.ArmoireGeneric;
    if (b.isSideArmoire(e, t)) return a.RegionType.ArmoireSide;
    if (b.isCornerArmoire(e, t)) return a.RegionType.ArmoireCorner;
    if (b.isUnClassifiedArmoire(e, t)) return a.RegionType.ArmoireUnClassified;
    if (b.isTV(e, t)) return a.RegionType.TV;
    if (b.isDiningTable(e, t)) return a.RegionType.TableDining;
    if (b.isDeskTable(e, t)) return a.RegionType.TableDesk;
    if (b.isDresserTable(e, t)) return a.RegionType.TableDresser;
    if (b.isBarTable(e, t)) return a.RegionType.TableBar;
    if (b.isUnknownTable(e, t)) return a.RegionType.TableUnknown;
    if (b.isSingleSofa(e, t)) return a.RegionType.SofaSingle;
    if (b.isMultipleSofa(e, t)) return a.RegionType.SofaMultiple;
    if (b.isLShapeSofa(e, t)) return a.RegionType.SofaLShape;
    if (b.isUShapeSofa(e, t)) return a.RegionType.SofaUShape;
    if (b.isChair(e, t)) return a.RegionType.Chair;
    if (b.isGenericCurtain(e, t)) return a.RegionType.CurtainGeneric;
    if (b.isSingleCurtain(e, t)) return a.RegionType.CurtainSingle;
    if (b.isRug(e, t)) return a.RegionType.Rug;
    if (b.isClothes(e, t)) return a.RegionType.Clothes;
    if (b.isFloorLight(e, t)) return a.RegionType.FloorLight;
    if (b.isSocket(e, t)) return a.RegionType.Socket;
    if (b.isBackgroundWall(e, t)) return a.RegionType.BackgroundWall;
    if (b.isToilet(e, t)) return a.RegionType.Toilet;
    if (b.isHeadShower(e, t)) return a.RegionType.ShowerHead;
    if (b.isRegionShower(e, t)) return a.RegionType.ShowerRegion;
    if (b.isShowerScreen(e, t)) return a.RegionType.ShowerScreen;
    if (b.isBasin(e, t)) return a.RegionType.Basin;
    if (b.isWasher(e, t)) return a.RegionType.Washer;
    if (b.isPlants(e, t)) return a.RegionType.Plants;
    if (t) {

        const e = new s.ContentType(t);
        if (i.ContentUtils.isCeilingAttachedLight(e)) return a.RegionType.CeilingAttachedLight;
        if (i.ContentUtils.isValidCeilingAttached(e)) return a.RegionType.CeilingAttachedGeneric
    }
return a.RegionType.UnClassified
}
static isWallAttached(e, n, o = !0) {

    const r = t.TypeConfigs.wallAttached.some((t => t.isSame(new c(e, n))));
    return o ? r  ||  n ? .indexOf("wall-attached") > -1 : r
}
static isCeilingLightWithBed(e, n) {

    return t.CeilingLightWithBedConfigs.some((t => t.isSame(new c(e, n))))
}
static isBathtub(e, n) {

    return l(t.BathtubConfigs).some((t => t.isSame(new c(e, n))))
}
static isShowerRoom(e, n) {

    return l(t.ShowerRoomConfigs).some((t => t.isSame(new c(e, n))))
}
}
t.EntityTypeChecker = b;
class v {

    static _getSofaTypes(e) {

        let t = [];
        return e   == =  a.RegionType.SofaMultiple ? t = [a.RegionType.SofaMultiple,
            a.RegionType.SofaLShape,
            a.RegionType.SofaUShape,
            a.RegionType.SofaSingle] : e   == =  a.RegionType.SofaLShape ? t = [a.RegionType.SofaLShape,
            a.RegionType.SofaMultiple,
            a.RegionType.SofaUShape,
            a.RegionType.SofaSingle] : e   == =  a.RegionType.SofaUShape ? t = [a.RegionType.SofaUShape,
            a.RegionType.SofaLShape,
            a.RegionType.SofaMultiple,
            a.RegionType.SofaSingle] : e   == =  a.RegionType.SofaSingle  &&  (t = [a.RegionType.SofaSingle, a.RegionType.SofaMultiple, a.RegionType.SofaLShape, a.RegionType.SofaUShape]),
        t
    }
static _getTableTypes(e) {

    let t = [];
    return e   == =  a.RegionType.TableDining ? t = [a.RegionType.TableDining,
        a.RegionType.TableDesk,
        a.RegionType.TableBar,
        a.RegionType.TableUnknown] : e   == =  a.RegionType.TableDesk ? t = [a.RegionType.TableDesk,
        a.RegionType.TableDining,
        a.RegionType.TableBar,
        a.RegionType.TableUnknown] : e   == =  a.RegionType.TableBar ? t = [a.RegionType.TableBar,
        a.RegionType.TableDining,
        a.RegionType.TableDesk,
        a.RegionType.TableUnknown] : e   == =  a.RegionType.TableUnknown  &&  (t = [a.RegionType.TableUnknown, a.RegionType.TableDining, a.RegionType.TableDesk, a.RegionType.TableBar]),
    t
}
static _getArmoireTypes(e) {

    let t = [];
    return e   == =  a.RegionType.ArmoireGeneric ? t = [a.RegionType.ArmoireSide,
        a.RegionType.ArmoireUnClassified,
        a.RegionType.ArmoireCorner] : e   == =  a.RegionType.ArmoireCorner ? t = [a.RegionType.ArmoireGeneric,
        a.RegionType.ArmoireSide,
        a.RegionType.ArmoireUnClassified] : e   == =  a.RegionType.ArmoireSide ? t = [a.RegionType.ArmoireGeneric,
        a.RegionType.ArmoireUnClassified,
        a.RegionType.ArmoireCorner] : e   == =  a.RegionType.ArmoireUnClassified  &&  (t = [a.RegionType.ArmoireGeneric, a.RegionType.ArmoireSide, a.RegionType.ArmoireCorner]),
    t
}
static _getBedTypes(e) {

    return [a.RegionType.SofaMultiple,
        a.RegionType.SofaLShape,
        a.RegionType.SofaUShape]
}
static _findMostSimilar(e, t, n, o = !1) {

    if (e.length > 0) {

        const a = [];
        return n.forEach((n => {

            if (n.co instanceof r.ContentGroupConstraintObject) {

                const r = e.indexOf(n.co.groupType);
                if (r > -1) {

                    const e = Math.abs(t.x - n.size.x),
                    i = Math.abs(t.y - n.size.y);
                    (o  ||  (n.size.x < t.x  ||  e < 1)  &&  (n.size.y < t.y  ||  i < 1))  &&  a.push({

                        co: n.co,
                        typeDis: r,
                        sizeDis: e + i
                    })
            }
    }
})),
a.sort(((e, t) => e.typeDis  ! ==   t.typeDis ? e.typeDis - t.typeDis : e.sizeDis - t.sizeDis)),
a[0] ? .co
}
}
static getComplement(e, t) {

    if (e.co instanceof r.ContentGroupConstraintObject) {

        if (e.co.groupType.startsWith(a.BaseRegionType.Sofa)) return v._findMostSimilar(v._getSofaTypes(e.co.groupType), e.size, t, !0);
        if (e.co.groupType.startsWith(a.BaseRegionType.Table)) return v._findMostSimilar(v._getTableTypes(e.co.groupType), e.size, t, !0)
    }
}
static getComplementBySize(e, t) {

    if (e.co instanceof r.ContentGroupConstraintObject) {

        const n = [],
        o = e.size;
        return t.forEach((e => {

            const t = Math.abs(o.x - e.size.x),
            r = Math.abs(o.y - e.size.y);
            (e.size.x < o.x  ||  t < .001)  &&  (e.size.y < o.y  ||  r < .001)  &&  n.push({

                co: e.co,
                dis: t + r
            })
    })),
n.sort(((e, t) => e.dis - t.dis)),
n[0] ? .co
}
}
}
t.ComplementTypeHelper = v
}
