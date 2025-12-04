var APP_DATA = {
  "scenes": [
    {
      "id": "0-formal-living",
      "name": "Formal Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.0434213597796127,
          "pitch": 0.1931283080150461,
          "rotation": 0,
          "target": "1-formal-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-formal-living",
      "name": "Formal Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.15893144624738298,
        "pitch": 0.010537725860022107,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.3678544543679969,
          "pitch": 0.060477670091659164,
          "rotation": 0,
          "target": "0-formal-living"
        },
        {
          "yaw": 2.989563741189299,
          "pitch": 0.23279153067281655,
          "rotation": 0,
          "target": "2-family-living"
        },
        {
          "yaw": -2.4571705481343713,
          "pitch": 0.05858628254715015,
          "rotation": 0,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-family-living",
      "name": "Family Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 2.6256761454356745,
        "pitch": 0.017268721725944403,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 1.0239812597192355,
          "pitch": 0.31811710939281035,
          "rotation": 0,
          "target": "1-formal-living"
        },
        {
          "yaw": -0.43975245124840434,
          "pitch": 0.07876888810676697,
          "rotation": 0,
          "target": "3-dining"
        },
        {
          "yaw": 1.9400535479216234,
          "pitch": -0.06337131876398239,
          "rotation": 0,
          "target": "8-kids-bedroom"
        },
        {
          "yaw": 0.35014014297978413,
          "pitch": -0.06055861907950444,
          "rotation": 0.7853981633974483,
          "target": "20-upper-living"
        },
        {
          "yaw": -0.7343720682725685,
          "pitch": -0.030379302789093288,
          "rotation": 0,
          "target": "4-wash"
        },
        {
          "yaw": -0.17298494506407458,
          "pitch": -0.06265450220805846,
          "rotation": 1.5707963267948966,
          "target": "6-parents-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dining",
      "name": "Dining",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.8229636534698965,
        "pitch": 0.006082921725198531,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 2.265922526207407,
          "pitch": 0.3689963322259544,
          "rotation": 0,
          "target": "2-family-living"
        },
        {
          "yaw": 1.587141435570131,
          "pitch": 0.1730478562166713,
          "rotation": 4.71238898038469,
          "target": "1-formal-living"
        },
        {
          "yaw": 0.24290904975310212,
          "pitch": -0.25572376794324825,
          "rotation": 0,
          "target": "20-upper-living"
        },
        {
          "yaw": -0.7020549674117831,
          "pitch": 0.10877597089199398,
          "rotation": 1.5707963267948966,
          "target": "5-passage"
        },
        {
          "yaw": -1.015843504397015,
          "pitch": 0.08181395922760792,
          "rotation": 1.5707963267948966,
          "target": "6-parents-bedroom"
        },
        {
          "yaw": -1.851930629808674,
          "pitch": 0.06399366841622012,
          "rotation": 0,
          "target": "4-wash"
        },
        {
          "yaw": 1.849835246537256,
          "pitch": 0.1001221692436598,
          "rotation": 0,
          "target": "8-kids-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-wash",
      "name": "Wash",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -2.34907978401826,
        "pitch": 0.025695461266195707,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.016410515011830995,
          "pitch": 0.0634470335777273,
          "rotation": 5.497787143782138,
          "target": "20-upper-living"
        },
        {
          "yaw": 0.5170683281921598,
          "pitch": 0.0628481988526044,
          "rotation": 0,
          "target": "2-family-living"
        },
        {
          "yaw": -0.5434797052194078,
          "pitch": 0.07181012597319025,
          "rotation": 0,
          "target": "6-parents-bedroom"
        },
        {
          "yaw": -0.20780483179192188,
          "pitch": 0.12950986049714963,
          "rotation": 5.497787143782138,
          "target": "5-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-passage",
      "name": "Passage",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 2.043777876607228,
        "pitch": 0.050726267481522314,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": -3.003058769014517,
          "pitch": 0.021381231998734762,
          "rotation": 0,
          "target": "16-kitchen"
        },
        {
          "yaw": 0.3487378616929053,
          "pitch": 0.08658303861696304,
          "rotation": 0,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-parents-bedroom",
      "name": "Parents Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.15142531104259227,
          "pitch": 0.18768442512791772,
          "rotation": 0,
          "target": "7-parents-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-parents-bedroom",
      "name": "Parents Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.12042747383920727,
        "pitch": -0.0001737839898261484,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.09963075780332709,
          "pitch": 0.1846969925028752,
          "rotation": 0,
          "target": "6-parents-bedroom"
        },
        {
          "yaw": 0.49200089213599085,
          "pitch": -0.010929324657045214,
          "rotation": 1.5707963267948966,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-kids-bedroom",
      "name": "Kids Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.1726858091901402,
        "pitch": 0.08411204362018587,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.5909309220383481,
          "pitch": 0.18713713435271728,
          "rotation": 0,
          "target": "9-kids-bedroom"
        },
        {
          "yaw": -0.8760983508119224,
          "pitch": -0.002340381045321749,
          "rotation": 4.71238898038469,
          "target": "2-family-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-kids-bedroom",
      "name": "Kids Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.1449918563068735,
        "pitch": -0.012052472294456607,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 2.0528521712265846,
          "pitch": 0.03713961650377229,
          "rotation": 0,
          "target": "2-family-living"
        },
        {
          "yaw": 1.3339584090071863,
          "pitch": 0.12911458589565683,
          "rotation": 0,
          "target": "8-kids-bedroom"
        },
        {
          "yaw": 0.10993864068360715,
          "pitch": 0.21163812759918343,
          "rotation": 0,
          "target": "10-kids-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-kids-bedroom",
      "name": "Kids Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.1648547119604107,
        "pitch": 0.008413382926146795,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": -0.30805189795553467,
          "pitch": 0.2529483383524891,
          "rotation": 6.283185307179586,
          "target": "9-kids-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-ff-master-bedroom",
      "name": "FF Master Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.041532877399998114,
        "pitch": 0,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.041532847785406446,
          "pitch": 0.09519619540089863,
          "rotation": 0,
          "target": "12-ff-master-bedroom"
        },
        {
          "yaw": -0.3870918032000201,
          "pitch": 0.047397517629022445,
          "rotation": 0,
          "target": "13-ff-master-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-ff-master-bedroom",
      "name": "FF Master Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.1359480103205062,
        "pitch": 0.005587028214749878,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.3128688239065447,
          "pitch": 0.09455992996496043,
          "rotation": 4.71238898038469,
          "target": "21-upper-living"
        },
        {
          "yaw": 0.7625313529041886,
          "pitch": 0.09009213210320333,
          "rotation": 0,
          "target": "12-ff-master-bedroom"
        },
        {
          "yaw": -2.504653012387516,
          "pitch": 0.18595639376859552,
          "rotation": 0,
          "target": "13-ff-master-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-ff-master-bedroom",
      "name": "FF Master Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.6396204016518316,
        "pitch": 0.25462510213709777,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": -0.07959886458981913,
          "pitch": 0.2549750083667419,
          "rotation": 0,
          "target": "12-ff-master-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-ff-guest-bedroom",
      "name": "FF Guest Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.2377358247134289,
        "pitch": 0.014025461666093975,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": -0.5773260810573397,
          "pitch": 0.03352727779924436,
          "rotation": 0,
          "target": "20-upper-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-multi-purpose",
      "name": "Multi Purpose",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.867108180687449,
          "pitch": 0.09865282478404858,
          "rotation": 0,
          "target": "20-upper-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.7601512835306767,
        "pitch": 0.0020030323197453015,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.17498137546654746,
          "pitch": 0.2303551292920769,
          "rotation": 0,
          "target": "17-work-area"
        },
        {
          "yaw": 2.4782514670905096,
          "pitch": 0.16295860644976123,
          "rotation": 0,
          "target": "5-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-work-area",
      "name": "Work Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.283184459896347,
          "pitch": 0.10463749598743988,
          "rotation": 1.5707963267948966,
          "target": "16-kitchen"
        },
        {
          "yaw": -1.5277500470240675,
          "pitch": -0.00318796907689034,
          "rotation": 0,
          "target": "5-passage"
        },
        {
          "yaw": 0.9589381880532564,
          "pitch": 0.1516913253072918,
          "rotation": 4.71238898038469,
          "target": "18-laundry-space"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-laundry-space",
      "name": "Laundry Space",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.558231432569265,
        "pitch": 0.08365901535623266,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.07717449783345742,
          "pitch": 0.004139356061134691,
          "rotation": 4.71238898038469,
          "target": "19-maids-room"
        },
        {
          "yaw": -1.1088095447735302,
          "pitch": 0.2264141705386784,
          "rotation": 0,
          "target": "17-work-area"
        },
        {
          "yaw": -1.2119913768411994,
          "pitch": 0.036362365311429556,
          "rotation": 1.5707963267948966,
          "target": "16-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-maids-room",
      "name": "Maids Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.217216241457022,
        "pitch": 0.4251146450858627,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 2.1560454481594498,
          "pitch": 0.1137440207550533,
          "rotation": 0,
          "target": "18-laundry-space"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-upper-living",
      "name": "Upper Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.29447467481693756,
          "pitch": 0.25054515157638946,
          "rotation": 0,
          "target": "21-upper-living"
        },
        {
          "yaw": -1.426143496068942,
          "pitch": 0.01209578518436416,
          "rotation": 0,
          "target": "11-ff-master-bedroom"
        },
        {
          "yaw": -2.325394906637648,
          "pitch": 0.03494020818188304,
          "rotation": 0,
          "target": "15-multi-purpose"
        },
        {
          "yaw": 2.928799939584641,
          "pitch": 0.010621822837221018,
          "rotation": 0,
          "target": "14-ff-guest-bedroom"
        },
        {
          "yaw": -2.687924534184461,
          "pitch": 0.27594843335612396,
          "rotation": 0,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-upper-living",
      "name": "Upper Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.11914068308136727,
        "pitch": -0.005552832731254398,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.5733791982724998,
          "pitch": 0.07465046008718801,
          "rotation": 0,
          "target": "15-multi-purpose"
        },
        {
          "yaw": -0.09490292584802873,
          "pitch": 0.19160527864474552,
          "rotation": 0,
          "target": "20-upper-living"
        },
        {
          "yaw": 1.0748191220910819,
          "pitch": -0.0441356907960575,
          "rotation": 1.5707963267948966,
          "target": "11-ff-master-bedroom"
        },
        {
          "yaw": 0.01637685129290567,
          "pitch": 0.009518899176374163,
          "rotation": 4.71238898038469,
          "target": "14-ff-guest-bedroom"
        },
        {
          "yaw": 0.30625061353759975,
          "pitch": -0.03126834447749971,
          "rotation": 0,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Vimal Residence",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
