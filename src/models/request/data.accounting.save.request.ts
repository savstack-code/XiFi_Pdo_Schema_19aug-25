interface AccountingStart {
  username: string;
  start_time: string;
  session_time: string;
  download: string;
  upload: string;
  called_station: string;
  calling_station: string;
  location_id: string;
}

interface AccountingUpdate {
  username: string;
  start_time: string;
  session_time: string;
  download: string;
  upload: string;
  called_station: string;
  calling_station: string;
  location_id: string;
}

interface AccountingStop {
  username: string;
  start_time: string;
  session_time: string;
  download: string;
  upload: string;
  called_station: string;
  calling_station: string;
  location_id: string;
  stop_time: string;
  terminate_cause: string;
}

export default interface DataAccountingSaveRequest {
  accounting_start: Array<AccountingStart>;
  accounting_update: Array<AccountingUpdate>;
  accounting_stop: Array<AccountingStop>;
}
