import { ApiUtils } from '../api-utils/api-utils';
import { ENDPOINTS } from '../data/endpoints';
import { buildCityQuery } from '../data/query-params';

export interface ActivityResponse {
  date: string;
  activity: string;
  rank: number;
  reason: string;
}

export class ActivityService {
  private api: ApiUtils;

  constructor() {
    this.api = new ApiUtils();
  }

  /**Calls Activity Ranking API for a city*/
  
  async getActivityRanking(city: string) {
    await this.api.init(); // loads base URL, headers, etc.

    const response = await this.api.get({
      endpoint: ENDPOINTS.ACTIVITY_RANKING,
      query: buildCityQuery(city)
    });

    const body = await response.json();

    return {
      status: response.status(),
      headers: response.headers(),
      body: body as { activities: ActivityResponse[] }
    };
  }
}

