import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Agents, GetAgentsData } from '../interfaces';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AgentsService {
  #http = inject(HttpClient);

  getAgents(payload: GetAgentsData) {
    const params = Object.entries(payload)
      .filter((param) => !!param)
      .reduce((acc, [key, value]) => acc.set(key, value), new HttpParams());

    return this.#http.get<Agents>(
      'https://enxtlinux.enxt.solutions:8013/api/Messages/FWBReports/',
      { params },
    );
  }

  getMockAgents(payload: GetAgentsData) {
    return of({
      fwb_data: [
        {
          "fWB_Details": {
            "Sequence": 69,
            "AWBID": 8011,
            "AWB_Prefix": "097",
            "AWB_Serial": "03453671",
            "AWB_Origin": "AMS",
            "AWB_Destination": "PVG",
            "Pieces": 2,
            "Weight_Actual": 197,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 137,
            "ConsigneeId": 138,
            "ModifiedTime": "2019-10-26T21:35:29.727+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 137,
            "Account_Number": null,
            "Names": "KERRYLOGISTICS",
            "Addresses": "BOX210",
            "Place": "BORAS",
            "State": "BORAS",
            "Country_Code": "SE",
            "Post_Code": "50309"
          },
          "consignee_Details": {
            "Sequence": 138,
            "Account_Number": null,
            "Names": "KERRYEASLOGISTICSLIMITED",
            "Addresses": "3RDFLOORBLOCKBOFFICENO21JIWEN",
            "Place": "ROADPUDONG",
            "State": "ROADPUDON",
            "Country_Code": "CN",
            "Post_Code": "201207"
          }
        },
        {
          "fWB_Details": {
            "Sequence": 137,
            "AWBID": 1732,
            "AWB_Prefix": "097",
            "AWB_Serial": "03434992",
            "AWB_Origin": "MST",
            "AWB_Destination": "HKG",
            "Pieces": 15,
            "Weight_Actual": 15390,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 273,
            "ConsigneeId": 274,
            "ModifiedTime": "2019-10-26T21:46:33.4+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 273,
            "Account_Number": null,
            "Names": "PANALPINALUXEMBOURGS.A",
            "Addresses": "LUXAIRCARGOCENTER",
            "Place": "LUXEMBOURG",
            "State": null,
            "Country_Code": "LU",
            "Post_Code": "1017"
          },
          "consignee_Details": {
            "Sequence": 274,
            "Account_Number": null,
            "Names": "PANALPINACHINALTD.",
            "Addresses": "KWAICHUNGCONTAINERTERMINAL",
            "Place": "HONGKONG",
            "State": null,
            "Country_Code": "CN",
            "Post_Code": null
          }
        },
        {
          "fWB_Details": {
            "Sequence": 170,
            "AWBID": 1462,
            "AWB_Prefix": "097",
            "AWB_Serial": "03435541",
            "AWB_Origin": "LUX",
            "AWB_Destination": "PVG",
            "Pieces": 63,
            "Weight_Actual": 7534.4,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 339,
            "ConsigneeId": 340,
            "ModifiedTime": "2019-10-26T21:52:35.717+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 339,
            "Account_Number": null,
            "Names": "PANALPINALUXEMBOURGS.A",
            "Addresses": "LUXAIRCARGOCENTER",
            "Place": "LUXEMBOURG",
            "State": null,
            "Country_Code": "LU",
            "Post_Code": "1017"
          },
          "consignee_Details": {
            "Sequence": 340,
            "Account_Number": null,
            "Names": "PANALPINAWORLDTRANSPORTPRCLTD",
            "Addresses": "ROOM820AZONEFREETRADEZONE",
            "Place": "SHANGHAI",
            "State": null,
            "Country_Code": "CN",
            "Post_Code": "201202"
          }
        },
        {
          "fWB_Details": {
            "Sequence": 253,
            "AWBID": 1563,
            "AWB_Prefix": "097",
            "AWB_Serial": "03597963",
            "AWB_Origin": "HKG",
            "AWB_Destination": "MST",
            "Pieces": 350,
            "Weight_Actual": 3101,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 505,
            "ConsigneeId": 506,
            "ModifiedTime": "2019-10-26T22:04:41.893+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 505,
            "Account_Number": null,
            "Names": "MORRISONEXPRESSCOLTD",
            "Addresses": "NO223HINGFONGRD",
            "Place": "HKG",
            "State": null,
            "Country_Code": "HK",
            "Post_Code": "852000"
          },
          "consignee_Details": {
            "Sequence": 506,
            "Account_Number": null,
            "Names": "MORRISONEXPRESSNLBV",
            "Addresses": "PORTUGALLAAN9",
            "Place": "AMS",
            "State": null,
            "Country_Code": "NL",
            "Post_Code": "6199"
          }
        },
        {
          "fWB_Details": {
            "Sequence": 270,
            "AWBID": 8123,
            "AWB_Prefix": "097",
            "AWB_Serial": "03124962",
            "AWB_Origin": "AMS",
            "AWB_Destination": "TLV",
            "Pieces": 17,
            "Weight_Actual": 13220,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 539,
            "ConsigneeId": 540,
            "ModifiedTime": "2019-10-26T22:07:15.593+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 539,
            "Account_Number": null,
            "Names": "CARGOMASTERSBV",
            "Addresses": "JACOBUZSPIJKERDREEF190",
            "Place": "HOOFDDORP",
            "State": null,
            "Country_Code": "NL",
            "Post_Code": "2132PZ"
          },
          "consignee_Details": {
            "Sequence": 540,
            "Account_Number": null,
            "Names": "UTI",
            "Addresses": "HAAYALON12",
            "Place": "GANEYYAARLOD",
            "State": null,
            "Country_Code": "IL",
            "Post_Code": "7135220"
          }
        },
        {
          "fWB_Details": {
            "Sequence": 305,
            "AWBID": 1474,
            "AWB_Prefix": "099",
            "AWB_Serial": "00011675",
            "AWB_Origin": "AMS",
            "AWB_Destination": "DWC",
            "Pieces": 23,
            "Weight_Actual": 1406,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 609,
            "ConsigneeId": 610,
            "ModifiedTime": "2019-10-26T22:15:38.407+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 609,
            "Account_Number": null,
            "Names": "BTSLOGISTICSBV",
            "Addresses": "REYKJAVIKWEG2",
            "Place": "SCHIPHOL",
            "State": null,
            "Country_Code": "NL",
            "Post_Code": "1118LC"
          },
          "consignee_Details": {
            "Sequence": 610,
            "Account_Number": null,
            "Names": "CODOGNOTTOMIDDLEEASTFZE",
            "Addresses": "POBOX3272030",
            "Place": "DUBAIAIRPORT",
            "State": null,
            "Country_Code": "AE",
            "Post_Code": "3272030"
          }
        },
        {
          "fWB_Details": {
            "Sequence": 363,
            "AWBID": 1636,
            "AWB_Prefix": "097",
            "AWB_Serial": "02852931",
            "AWB_Origin": "ZAZ",
            "AWB_Destination": "GYD",
            "Pieces": 55,
            "Weight_Actual": 590,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 725,
            "ConsigneeId": 726,
            "ModifiedTime": "2019-10-26T22:30:07.707+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 725,
            "Account_Number": null,
            "Names": "BERSHKABSKESPANASA",
            "Addresses": "DIPUTACIONEDIFICIOINDITEX15143",
            "Place": "AREIXOCORUNA",
            "State": null,
            "Country_Code": "ES",
            "Post_Code": "15143"
          },
          "consignee_Details": {
            "Sequence": 726,
            "Account_Number": null,
            "Names": "RETAILAZERBAIJANLDTLIABILITYCOM",
            "Addresses": "42NIZAMISTREET",
            "Place": "NIZAMI",
            "State": null,
            "Country_Code": "AZ",
            "Post_Code": "1005"
          }
        },
        {
          "fWB_Details": {
            "Sequence": 382,
            "AWBID": 1510,
            "AWB_Prefix": "099",
            "AWB_Serial": "00015584",
            "AWB_Origin": "MST",
            "AWB_Destination": "SVO",
            "Pieces": 6,
            "Weight_Actual": 1246,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 763,
            "ConsigneeId": 764,
            "ModifiedTime": "2019-10-26T23:01:38.043+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 763,
            "Account_Number": null,
            "Names": "GILATSATELLITENETWORKSLTD",
            "Addresses": "21YEGIAKAPAYIMSTY",
            "Place": "PETACH",
            "State": null,
            "Country_Code": "IL",
            "Post_Code": "49130"
          },
          "consignee_Details": {
            "Sequence": 764,
            "Account_Number": null,
            "Names": "GILATSATELLITENETWORKSEURASIA",
            "Addresses": "SUSCHEVSKAYASTR27BLD2OFF2.5",
            "Place": "MOSCOW",
            "State": null,
            "Country_Code": "RU",
            "Post_Code": null
          }
        },
        {
          "fWB_Details": {
            "Sequence": 384,
            "AWBID": 8179,
            "AWB_Prefix": "097",
            "AWB_Serial": "03666692",
            "AWB_Origin": "LHR",
            "AWB_Destination": "PVG",
            "Pieces": 19,
            "Weight_Actual": 3990,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 767,
            "ConsigneeId": 768,
            "ModifiedTime": "2019-10-26T22:32:31.357+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 767,
            "Account_Number": null,
            "Names": "DHLGLOBALFORWARDING",
            "Addresses": "KESTRELWAYDAWLEYROAD",
            "Place": "HAYESMIDDLESEX",
            "State": null,
            "Country_Code": "UK",
            "Post_Code": "GBUB31H"
          },
          "consignee_Details": {
            "Sequence": 768,
            "Account_Number": null,
            "Names": "DHLGLOBALFORWARDING",
            "Addresses": "NO529HAITIANYIROAD",
            "Place": "PUDONG",
            "State": null,
            "Country_Code": "CN",
            "Post_Code": "201202"
          }
        },
        {
          "fWB_Details": {
            "Sequence": 456,
            "AWBID": 8264,
            "AWB_Prefix": "097",
            "AWB_Serial": "03639344",
            "AWB_Origin": "HHN",
            "AWB_Destination": "PVG",
            "Pieces": 2,
            "Weight_Actual": 11.4,
            "Weight_Identifier": "Kg",
            "Volume": null,
            "Volume_Identifier": null,
            "Goods_Description": "",
            "AgentDetailsId": null,
            "ShipperId": 911,
            "ConsigneeId": 912,
            "ModifiedTime": "2019-10-26T22:55:20.547+00:00"
          },
          "agent_Details": null,
          "shipper_Details": {
            "Sequence": 911,
            "Account_Number": null,
            "Names": "IPSENAIRLOGISTICS",
            "Addresses": "NIENDORFERSTR172",
            "Place": "NORDERSTEDT",
            "State": null,
            "Country_Code": "DE",
            "Post_Code": "22848"
          },
          "consignee_Details": {
            "Sequence": 912,
            "Account_Number": null,
            "Names": "TAELOGISTICSCO",
            "Addresses": "2FL.NO2BLDG.NO89FIRSTOFKONGGANG",
            "Place": "HONQIANAIRPORT",
            "State": null,
            "Country_Code": "CN",
            "Post_Code": "SHANGHAI"
          }
        }
      ],
      totalRecords: 10
    } as Agents)
  }
}
