import { dataAccountingService } from '../../services/data.accounting.service';
import DataAccountingSaveRequest from "../../models/request/data.accounting.save.request";
import logger from '../../config/winston.logger';

export const saveDataAccounting = async (request: DataAccountingSaveRequest) => {
    //logger.info(JSON.stringify(request));
    const result = await dataAccountingService.saveDataAccounting(request);
    return result;
}
