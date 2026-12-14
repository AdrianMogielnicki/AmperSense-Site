import addDashboard from '../assets/screenshots/add-dashboard.jpg';
import generatorEsp32Models from '../assets/screenshots/generator-esp32-models.jpg';
import generatorCommunication from '../assets/screenshots/generator-communication.jpg';
import generatorBleSettings from '../assets/screenshots/generator-ble-settings.jpg';
import generatorWidgetsEmpty from '../assets/screenshots/generator-widgets-empty.jpg';
import widgetsFreePlan from '../assets/screenshots/widgets-free-plan.jpg';
import widgetsSuper1 from '../assets/screenshots/widgets-super-1.jpg';
import widgetsSuper2 from '../assets/screenshots/widgets-super-2.jpg';
import widgetsSuper3Premium from '../assets/screenshots/widgets-super-3-premium.jpg';
import widgetsPremium1 from '../assets/screenshots/widgets-premium-1.jpg';
import widgetsPremium2 from '../assets/screenshots/widgets-premium-2.jpg';
import widgetsPremium3 from '../assets/screenshots/widgets-premium-3.jpg';
import configMultiControl1 from '../assets/screenshots/config-multi-control-1.jpg';
import configMultiControl2 from '../assets/screenshots/config-multi-control-2.jpg';
import configMultiControl3 from '../assets/screenshots/config-multi-control-3.jpg';
import configChartX3_1 from '../assets/screenshots/config-chart-x3-1.jpg';
import configChartX3_2 from '../assets/screenshots/config-chart-x3-2.jpg';
import settingsAppearanceHelp from '../assets/screenshots/settings-appearance-help.jpg';
import settingsLegalData from '../assets/screenshots/settings-legal-data.jpg';
import inAppWidgetGuide from '../assets/screenshots/in-app-widget-guide.jpg';
import firstSteps1 from '../assets/screenshots/first-steps-1.jpg';
import firstSteps2 from '../assets/screenshots/first-steps-2.jpg';

export const SCREENSHOTS = {
  addDashboard,
  generatorEsp32Models,
  generatorCommunication,
  generatorBleSettings,
  generatorWidgetsEmpty,
  widgetsFreePlan,
  widgetsSuper1,
  widgetsSuper2,
  widgetsSuper3Premium,
  widgetsPremium1,
  widgetsPremium2,
  widgetsPremium3,
  configMultiControl1,
  configMultiControl2,
  configMultiControl3,
  configChartX3_1,
  configChartX3_2,
  settingsAppearanceHelp,
  settingsLegalData,
  inAppWidgetGuide,
  firstSteps1,
  firstSteps2,
} as const;

export type ScreenshotKey = keyof typeof SCREENSHOTS;
