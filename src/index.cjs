'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	findCourtAuctionByAddress: { path: "/rest/court_auction_address", method: "POST" },
	estimateCourtAuctionPrice: { path: "/rest/court_auction_estimate", method: "POST" },
	getCourtAuctionStats: { path: "/rest/court_auction_stats", method: "POST" },
	compareCourtAuctionMarket: { path: "/rest/court_auction_market", method: "POST" },
	summarizeCourtAuctionRights: { path: "/rest/court_auction_rights", method: "POST" },
	getCourtAuctionReport: { path: "/rest/court_auction_report", method: "POST" },
};

/** 경매 주소 역조회 */
function findCourtAuctionByAddress(input, options) {
	return request(OPS.findCourtAuctionByAddress, input, options);
}

/** 경매 예상 낙찰가 */
function estimateCourtAuctionPrice(input, options) {
	return request(OPS.estimateCourtAuctionPrice, input, options);
}

/** 경매 지역·용도 통계 */
function getCourtAuctionStats(input, options) {
	return request(OPS.getCourtAuctionStats, input, options);
}

/** 경매 시세 비교 */
function compareCourtAuctionMarket(input, options) {
	return request(OPS.compareCourtAuctionMarket, input, options);
}

/** 경매 권리관계 요약 */
function summarizeCourtAuctionRights(input, options) {
	return request(OPS.summarizeCourtAuctionRights, input, options);
}

/** 경매 종합 보고서 */
function getCourtAuctionReport(input, options) {
	return request(OPS.getCourtAuctionReport, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		findCourtAuctionByAddress: bind(findCourtAuctionByAddress),
		estimateCourtAuctionPrice: bind(estimateCourtAuctionPrice),
		getCourtAuctionStats: bind(getCourtAuctionStats),
		compareCourtAuctionMarket: bind(compareCourtAuctionMarket),
		summarizeCourtAuctionRights: bind(summarizeCourtAuctionRights),
		getCourtAuctionReport: bind(getCourtAuctionReport),
	};
}

module.exports = findCourtAuctionByAddress;
module.exports.default = findCourtAuctionByAddress;
Object.assign(module.exports, { findCourtAuctionByAddress, estimateCourtAuctionPrice, getCourtAuctionStats, compareCourtAuctionMarket, summarizeCourtAuctionRights, getCourtAuctionReport, createClient, ApickError });
