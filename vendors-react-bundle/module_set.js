/**
 * Module: module_set
 * Original ID: set
 */

function(e) {

    (e & S.PerformanceUserMarkLogLevel)   == =  S.PerformanceUserMarkLogLevel ? (S.StartPerformanceCounter = S._StartUserMark, S.EndPerformanceCounter = S._EndUserMark) : (e & S.PerformanceConsoleLogLevel)   == =  S.PerformanceConsoleLogLevel ? (S.StartPerformanceCounter = S._StartPerformanceConsole, S.EndPerformanceCounter = S._EndPerformanceConsole) : (S.StartPerformanceCounter = S._StartPerformanceCounterDisabled, S.EndPerformanceCounter = S._EndPerformanceCounterDisabled)
}
