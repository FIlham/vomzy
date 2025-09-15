import axios from "axios"

const URI = "https://music.youtube.com/youtubei/v1/player?prettyPrint=false"
const headers = {
    "accept": "*/*",
    "User-Agent": 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
    "x-goog-visitor-id": 'CgtyVVozUElxUVpWZyj26ZrGBjIKCgJJRBIEGgAgEA%3D%3D',
    "x-youtube-bootstrap-logged-in": false,
    "x-youtube-client-name": 67,
    "x-youtube-client-version": '1.20250910.03.00'
}
const context = {
    context: {
        client: {
            clientName: "WEB_REMIX",
            clientVersion: "1.20250910.03.00",
            osName: "Windows",
            osVersion: "10.0",
            platform: "DESKTOP",
            playerType: "UNIPLAYER"
        },
        user: {
            lockedSafetyMode
                :
                false
        }
    }
}
const playbackContext = {
    contentPlaybackContext: {
        autoCaptionsDefaultOn
            :
            false,
        autonavState
            :
            "STATE_ON",
        html5Preference
            :
            "HTML5_PREF_WANTS",
        mdxContext
            :
            {},
        vis
            :
            10,
    }
}
const data = {"videoId":"bGAmJJKEaQE","context":{"client":{"hl":"en","gl":"ID","remoteHost":"158.140.171.68","deviceMake":"","deviceModel":"","visitorData":"CgtyVVozUElxUVpWZyj26ZrGBjIKCgJJRBIEGgAgEA%3D%3D","userAgent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36,gzip(gfe)","clientName":"WEB_REMIX","clientVersion":"1.20250910.03.00","osName":"Windows","osVersion":"10.0","originalUrl":"https://music.youtube.com/search?q=calon+mantu+idaman","platform":"DESKTOP","clientFormFactor":"UNKNOWN_FORM_FACTOR","configInfo":{"appInstallData":"CPbpmsYGEJmYsQUQibDOHBDggoATEIv3zxwQ3rzOHBCd0LAFENPhrwUQ7aiAExDsxs8cEOjkzxwQlP6wBRCKgoATEIeszhwQ_LLOHBCIh7AFEMXWzxwQ4ujPHBDw488cELvZzhwQzICwBRDiuLAFEKudzxwQvbauBRD2q7AFELjkzhwQvZmwBRC9irAFEIHNzhwQ4OnPHBDa984cELnZzhwQxvfPHBCc188cEMXDzxwQ8J3PHBCZjbEFEJPyzxwQkcHPHBCL6c8cEK7WzxwQyfevBRDe6c8cELargBMQt-r-EhDM364FEJi5zxwQqffPHBD_ls8cEKHPzxwqMENBTVNIeFVjb0wyd0ROSGtCc2VVRXF2ZThBc3l2MV9wMVFVRHpmOEZ5N2NHSFFjPTAA","coldConfigData":"CPbpmsYGGjJBT2pGb3gzdHFlcEdQNnRxdE1sSDFpaTU5YnBHdG5FOXVUbUY3SG92aWdCczlxOU5OQSIyQU9qRm94M3RxZXBHUDZ0cXRNbEgxaWk1OWJwR3RuRTl1VG1GN0hvdmlnQnM5cTlOTkE%3D","coldHashData":"CPbpmsYGEhM4MzcyMjg4Nzg1MDY2MDg0NzkyGPbpmsYGMjJBT2pGb3gzdHFlcEdQNnRxdE1sSDFpaTU5YnBHdG5FOXVUbUY3SG92aWdCczlxOU5OQToyQU9qRm94M3RxZXBHUDZ0cXRNbEgxaWk1OWJwR3RuRTl1VG1GN0hvdmlnQnM5cTlOTkE%3D","hotHashData":"CPbpmsYGEhQxMzc1NDc0OTkyODE5NjYzNzEzMRj26ZrGBjIyQU9qRm94M3RxZXBHUDZ0cXRNbEgxaWk1OWJwR3RuRTl1VG1GN0hvdmlnQnM5cTlOTkE6MkFPakZveDN0cWVwR1A2dHF0TWxIMWlpNTlicEd0bkU5dVRtRjdIb3ZpZ0JzOXE5Tk5B"},"userInterfaceTheme":"USER_INTERFACE_THEME_DARK","timeZone":"Asia/Jakarta","browserName":"Chrome","browserVersion":"140.0.0.0","acceptHeader":"text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8","deviceExperimentId":"ChxOelUwT1RreU1EYzVOREE0T0Rrek9USXdNQT09EPbpmsYGGPbpmsYG","rolloutToken":"CODOn_LJiIedexDfrYDIysuPAxjipNm1rNePAw%3D%3D","screenWidthPoints":581,"screenHeightPoints":623,"screenPixelDensity":1,"screenDensityFloat":1.100000023841858,"utcOffsetMinutes":420,"playerType":"UNIPLAYER","tvAppInfo":{"livingRoomAppMode":"LIVING_ROOM_APP_MODE_UNSPECIFIED"},"clientScreen":"WATCH_FULL_SCREEN"},"user":{"lockedSafetyMode":false},"request":{"useSsl":true,"internalExperimentFlags":[],"consistencyTokenJars":[]},"clientScreenNonce":"feLB8OdWJGCUrfC9","adSignalsInfo":{"params":[{"key":"dt","value":"1757852921269"},{"key":"flash","value":"0"},{"key":"frm","value":"0"},{"key":"u_tz","value":"420"},{"key":"u_his","value":"4"},{"key":"u_h","value":"800"},{"key":"u_w","value":"1280"},{"key":"u_ah","value":"800"},{"key":"u_aw","value":"1280"},{"key":"u_cd","value":"24"},{"key":"bc","value":"31"},{"key":"bih","value":"623"},{"key":"biw","value":"567"},{"key":"brdim","value":"2,7,2,7,1280,0,584,623,581,623"},{"key":"vis","value":"1"},{"key":"wgl","value":"true"},{"key":"ca_type","value":"image"}]},"clickTracking":{"clickTrackingParams":"CK8CEMjeAiITCMKnqLag2I8DFeEdtwAdBXk5Z8oBBATl2IA="}},"playbackContext":{"contentPlaybackContext":{"html5Preference":"HTML5_PREF_WANTS","lactMilliseconds":"34","referer":"https://music.youtube.com/search?q=calon+mantu+idaman","signatureTimestamp":20340,"autonavState":"STATE_ON","autoCaptionsDefaultOn":false,"mdxContext":{},"vis":10},"devicePlaybackCapabilities":{"supportsVp9Encoding":true,"supportXhr":true}},"cpn":"9E5CClD3ZqQOVQ6Q","captionParams":{},"serviceIntegrityDimensions":{"poToken":"MnjdM0lc58iIDt0P9pPK4djlgAMedJbvOFQ9lTVuYlNw73sucqJBxg7fjRAA1Sm_bnwigQ0h1JmJvgHsezVwCN6Heg9g348on8S_nIfWpw9vBiGZlESihVy2ZmjiqC9TAG9o6mEFyHyIddhrHGJj-nyptRK8indxtJs="}}

axios.post(URI, {
    data: JSON.stringify(data)
}, { headers })
    .then((res) => console.log(res.data))
    .catch((res) => console.log(res))