import { SortOrder } from '../../shared';
import { AgentsSortNames } from '../consts';

export interface GetAgentsData {
  sortOrder?: SortOrder;
  sortName?: AgentsSortNames;
  pageNumber: number;
  pageSize: number;
  from: string;
  until: string;
}

export interface AgentDetails {
  fWB_Details: {
    Sequence: number;
    AWBID: number;
    AWB_Prefix: string;
    AWB_Serial: string;
    AWB_Origin: string;
    AWB_Destination: string;
    Pieces: number;
    Weight_Actual: number;
    Weight_Identifier: string;
    Volume: null;
    Volume_Identifier: null;
    Goods_Description: string;
    AgentDetailsId: null;
    ShipperId: number;
    ConsigneeId: number;
    ModifiedTime: string;
  };
  agent_Details: null;
  shipper_Details: {
    Sequence: number;
    Account_Number: null;
    Names: string;
    Addresses: string;
    Place: string;
    State: string;
    Country_Code: string;
    Post_Code: string;
  };
  consignee_Details: {
    Sequence: number;
    Account_Number: null;
    Names: string;
    Addresses: string;
    Place: string;
    State: string;
    Country_Code: string;
    Post_Code: string;
  };
  expanded?: boolean;
}

export interface Agents {
  fwb_data: AgentDetails[];
  totalRecords: number;
}
