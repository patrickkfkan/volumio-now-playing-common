import { DockComponentPlacement, ImageFit, CommonSettingsOf, WeatherIconStyle } from './CommonSettings.js';

export type NowPlayingScreenInfoViewLayout = {
  type?: 'auto' | 'custom';
  layout?: 'standard' | 'big-art' | 'ultra-wide';
  preferBiggerAlbumArt?: boolean;
};

// 'original': the icon as drawn; 'mono': one colour (`...MonoColor`).
export type FormatIconStyle = 'original' | 'mono';

export interface NowPlayingScreenSettings {
  // Track info: visibility
  trackInfoVisibility?: 'default' | 'custom';
  titleVisibility?: boolean;
  artistVisibility?: boolean;
  albumVisibility?: boolean;
  mediaInfoVisibility?: boolean;
  formatIconVisibility?: boolean;
  formatResolutionVisibility?: boolean;

  // Track info: font styles
  fontStyles?: 'default' | 'custom';
  titleFontStyle?: string;
  artistFontStyle?: string;
  albumFontStyle?: string;
  mediaInfoFontStyle?: string;
  formatResolutionFontStyle?: string;
  seekTimeFontStyle?: string;
  metadataFontStyle?: string;

  // Track info: font sizes
  fontSizes?: 'auto' | 'custom';
  titleFontSize?: string;
  artistFontSize?: string;
  albumFontSize?: string;
  mediaInfoFontSize?: string;
  formatResolutionFontSize?: string;
  seekTimeFontSize?: string;
  metadataFontSize?: string;
  syncedLyricsCurrentLineFontSize?: string;

  // Track info: font colors
  fontColors?: 'default' | 'custom';
  titleFontColor?: string;
  artistFontColor?: string;
  albumFontColor?: string;
  mediaInfoFontColor?: string;
  formatResolutionFontColor?: string;
  seekTimeFontColor?: string;
  metadataFontColor?: string;
  syncedLyricsColor?: string;
  syncedLyricsCurrentLineColor?: string;

  // Track info: text margins
  textMargins?: 'auto' | 'custom';
  titleMargin?: string;
  artistMargin?: string;
  albumMargin?: string;
  mediaInfoMargin?: string;
  formatResolutionMargin?: string;

  // Track info: text alignment
  textAlignmentH?: 'left' | 'center' | 'right';
  textAlignmentV?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  textAlignmentLyrics?: 'left' | 'center' | 'right';

  // Track info: max lines
  maxLines?: 'auto' | 'custom';
  maxTitleLines?: string;
  maxArtistLines?: string;
  maxAlbumLines?: string;

  // Track info: order
  trackInfoOrder?: 'default' | 'custom';
  trackInfoTitleOrder?: string;
  trackInfoArtistOrder?: string;
  trackInfoAlbumOrder?: string;
  trackInfoMediaInfoOrder?: string;
  trackInfoFormatIconOrder?: string;
  trackInfoFormatResolutionOrder?: string;

  // Track info: marquee title
  trackInfoMarqueeTitle?: boolean;

  // Track info: format icon shown on its own (see `formatIconVisibility`)
  formatIconStyle?: FormatIconStyle;
  formatIconMonoColor?: string;
  formatIconSize?: string;
  formatIconMargin?: string;

  // Widgets: colors
  widgetColors?: 'default' | 'custom';
  widgetPrimaryColor?: string;
  widgetHighlightColor?: string;

  // Widgets: visibility
  widgetVisibility?: 'default' | 'custom';
  playbackButtonsVisibility?: boolean;
  seekbarVisibility?: boolean;

  // Widgets: size / margins
  playbackButtonSizeType?: 'auto' | 'custom';
  playbackButtonSize?: string;
  seekbarStyling?: 'default' | 'custom';
  seekbarThickness?: string;
  seekbarShowThumb?: boolean;
  seekbarThumbSize?: string;
  seekbarBorderRadius?: string;
  widgetMargins?: 'auto' | 'custom';
  playbackButtonsMargin?: string;
  seekbarMargin?: string;

  // Albumart: visibility
  albumartVisibility?: boolean;

  // Albumart: size
  albumartSize?: 'auto' | 'custom';
  albumartWidth?: string;
  albumartHeight?: string;

  // Albumart: fit
  albumartFit?: ImageFit;

  // Albumart: border
  albumartBorder?: string;
  albumartBorderRadius?: string;

  // Albumart: margin
  albumartMargin?: string;

  // Dock component: menu
  dockedMenu?: {
    enabled?: boolean;
    iconSettings?: 'default' | 'custom';
    iconStyle?: 'ellipsis_v' | 'ellipsis_h' | 'hamburger';
    iconSize?: string;
    margin?: string;
  };

  // Dock component: action panel trigger
  dockedActionPanelTrigger?: {
    enabled?: boolean;
    iconSettings?: 'default' | 'custom';
    iconStyle?: 'expand_more' | 'expand_circle_down' | 'arrow_drop_down' | 'arrow_drop_down_circle' |
      'arrow_downward' | 'arrow_circle_down';
    iconSize?: string;
    iconColor?: string;
    opacity?: string;
    margin?: string;
  };

  // Dock component: volume indicator
  dockedVolumeIndicator?: {
    enabled?: boolean;
    fontSettings?: 'default' | 'custom';
    fontSize?: string;
    fontSizePercentSymbol?: string;
    fontColor?: string;
    iconSettings?: 'default' | 'custom';
    iconSize?: string;
    iconColor?: string;
    volumeBarPosition?: 'anchored' | 'center';
    volumeBarOrientation?: 'horizontal' | 'vertical';
    placement?: DockComponentPlacement;
    displayOrder?: string;
    margin?: string;
    showVolumeBarOnClick?: boolean;
  };

  // Dock component: clock
  dockedClock?: {
    enabled?: boolean;
    placement?: DockComponentPlacement;
    showInfo?: 'dateTime' | 'time' | 'date';
    fontSettings?: 'default' | 'custom';
    fontSize?: string;
    dateColor?: string;
    timeColor?: string;
    dateFormat?: 'default' | 'custom';
    yearFormat?: 'none' | 'numeric' | '2-digit';
    monthFormat?: 'short' | 'numeric' | '2-digit' | 'long';
    dayFormat?: 'numeric' | '2-digit';
    dayOfWeekFormat?: 'none' | 'long' | 'short';
    timeFormat?: 'default' | 'custom';
    hourFormat?: 'numeric' | '2-digit';
    hour24?: boolean;
    showSeconds?: boolean;
    displayOrder?: string;
    margin?: string;
  };

  // Dock component: weather
  dockedWeather?: {
    enabled?: boolean;
    placement?: DockComponentPlacement;
    fontSettings?: 'default' | 'custom';
    fontSize?: string;
    fontColor?: string;
    iconSettings?: 'default' | 'custom';
    iconStyle?: WeatherIconStyle;
    iconSize?: string;
    iconMonoColor?: string;
    iconAnimate?: boolean;
    displayOrder?: string;
    showHumidity?: boolean;
    showWindSpeed?: boolean;
    margin?: string;
  };

  // Dock component: media format
  dockedMediaFormat?: {
    enabled?: boolean;
    placement?: DockComponentPlacement;
    fontSettings?: 'default' | 'custom';
    fontSize?: string;
    fontColor?: string;
    displayOrder?: string;
    margin?: string;
  };

  // Dock component: format icon on its own
  dockedFormatIcon?: {
    enabled?: boolean;
    placement?: DockComponentPlacement;
    iconStyle?: FormatIconStyle;
    iconMonoColor?: string;
    iconSize?: string;
    displayOrder?: string;
    margin?: string;
  };

  // Dock component: format resolution (sample rate, bit depth...) on its own
  dockedFormatResolution?: {
    enabled?: boolean;
    placement?: DockComponentPlacement;
    fontSettings?: 'default' | 'custom';
    fontStyle?: string;
    fontSize?: string;
    fontColor?: string;
    displayOrder?: string;
    margin?: string;
  };

  // Info view layout settings
  infoViewLayout?: NowPlayingScreenInfoViewLayout;
}

export const DefaultNowPlayingScreenSettings: CommonSettingsOf<NowPlayingScreenSettings> = {
  // Track info: visibility
  trackInfoVisibility: 'default',
  titleVisibility: true,
  artistVisibility: true,
  albumVisibility: true,
  mediaInfoVisibility: true,
  formatIconVisibility: false,
  formatResolutionVisibility: false,

  // Track info: font styles
  fontStyles: 'default',
  titleFontStyle: '',
  artistFontStyle: '',
  albumFontStyle: '',
  mediaInfoFontStyle: '',
  formatResolutionFontStyle: '',
  seekTimeFontStyle: '',
  metadataFontStyle: '',

  // Track info: font sizes
  fontSizes: 'auto',
  titleFontSize: '',
  artistFontSize: '',
  albumFontSize: '',
  mediaInfoFontSize: '',
  formatResolutionFontSize: '',
  seekTimeFontSize: '',
  metadataFontSize: '',
  syncedLyricsCurrentLineFontSize: '',

  // Track info: font colors
  fontColors: 'default',
  titleFontColor: '#FFFFFF',
  artistFontColor: '#CCCCCC',
  albumFontColor: '#CCCCCC',
  mediaInfoFontColor: '#CCCCCC',
  formatResolutionFontColor: '#CCCCCC',
  seekTimeFontColor: '#CCCCCC',
  metadataFontColor: '#CCCCCC',
  syncedLyricsColor: '#777777',
  syncedLyricsCurrentLineColor: '#CCCCCC',

  // Track info: text margins
  textMargins: 'auto',
  titleMargin: '',
  artistMargin: '',
  albumMargin: '',
  mediaInfoMargin: '',
  formatResolutionMargin: '',

  // Track info: text alignment
  textAlignmentH: 'left',
  textAlignmentV: 'flex-start',
  textAlignmentLyrics: 'center',

  // Track info: max lines
  maxLines: 'auto',
  maxTitleLines: '',
  maxArtistLines: '',
  maxAlbumLines: '',

  // Track info: order
  trackInfoOrder: 'default',
  trackInfoTitleOrder: '',
  trackInfoArtistOrder: '',
  trackInfoAlbumOrder: '',
  trackInfoMediaInfoOrder: '',
  trackInfoFormatIconOrder: '',
  trackInfoFormatResolutionOrder: '',

  // Track info: marquee title
  trackInfoMarqueeTitle: false,

  // Track info: format icon shown on its own
  formatIconStyle: 'original',
  formatIconMonoColor: '#CCCCCC',
  formatIconSize: '',
  formatIconMargin: '',

  // Widgets: colors
  widgetColors: 'default',
  widgetPrimaryColor: '#CCCCCC',
  widgetHighlightColor: '#24A4F3',

  // Widgets: visibility
  widgetVisibility: 'default',
  playbackButtonsVisibility: true,
  seekbarVisibility: true,

  // Widgets: size / margins
  playbackButtonSizeType: 'auto',
  playbackButtonSize: '',
  seekbarStyling: 'default',
  seekbarThickness: '',
  seekbarBorderRadius: '',
  seekbarShowThumb: true,
  seekbarThumbSize: '',
  widgetMargins: 'auto',
  playbackButtonsMargin: '',
  seekbarMargin: '',

  // Albumart: visibility
  albumartVisibility: true,

  // Albumart: size
  albumartSize: 'auto',
  albumartWidth: '',
  albumartHeight: '',

  // Albumart: fit
  albumartFit: 'cover',

  // ALbumart: border
  albumartBorder: '',
  albumartBorderRadius: '',

  /// Albumart: margin
  albumartMargin: '',

  // Dock component: menu
  dockedMenu: {
    enabled: true,
    iconSettings: 'default',
    iconStyle: 'ellipsis_v',
    iconSize: '',
    margin: ''
  },

  // Dock component: action panel trigger
  dockedActionPanelTrigger: {
    enabled: true,
    iconSettings: 'default',
    iconStyle: 'expand_more',
    iconSize: '',
    iconColor: '#CCCCCC',
    opacity: '',
    margin: ''
  },

  dockedVolumeIndicator: {
    enabled: false,
    fontSettings: 'default',
    fontSize: '',
    fontSizePercentSymbol: '',
    fontColor: '#CCCCCC',
    iconSettings: 'default',
    iconSize: '',
    iconColor: '#CCCCCC',
    volumeBarPosition: 'center',
    volumeBarOrientation: 'horizontal',
    placement: 'bottom-right',
    displayOrder: '',
    margin: '',
    showVolumeBarOnClick: false
  },

  // Dock component: clock
  dockedClock: {
    enabled: false,
    placement: 'top-left',
    showInfo: 'dateTime',
    fontSettings: 'default',
    fontSize: '',
    dateColor: '#CCCCCC',
    timeColor: '#CCCCCC',
    dateFormat: 'default',
    yearFormat: 'none',
    monthFormat: 'short',
    dayFormat: 'numeric',
    dayOfWeekFormat: 'none',
    timeFormat: 'default',
    hourFormat: 'numeric',
    hour24: false,
    showSeconds: false,
    displayOrder: '',
    margin: ''
  },

  // Dock component: weather
  dockedWeather: {
    enabled: false,
    placement: 'top-left',
    fontSettings: 'default',
    fontSize: '',
    fontColor: '#CCCCCC',
    iconSettings: 'default',
    iconStyle: 'filled',
    iconSize: '',
    iconMonoColor: '#CCCCCC',
    iconAnimate: false,
    displayOrder: '',
    showHumidity: false,
    showWindSpeed: false,
    margin: ''
  },

  // Dock component: media format
  dockedMediaFormat: {
    enabled: false,
    placement: 'top-left',
    fontSettings: 'default',
    fontSize: '',
    fontColor: '#CCCCCC',
    displayOrder: '',
    margin: ''
  },

  // Dock component: format icon on its own
  dockedFormatIcon: {
    enabled: false,
    placement: 'top-left',
    iconStyle: 'original',
    iconMonoColor: '#CCCCCC',
    iconSize: '',
    displayOrder: '',
    margin: ''
  },

  // Dock component: format resolution on its own
  dockedFormatResolution: {
    enabled: false,
    placement: 'top-left',
    fontSettings: 'default',
    fontStyle: '',
    fontSize: '',
    fontColor: '#CCCCCC',
    displayOrder: '',
    margin: ''
  },

  // Info view settings
  infoViewLayout: {
    type: 'auto',
    layout: 'standard',
    preferBiggerAlbumArt: false
  }
};
