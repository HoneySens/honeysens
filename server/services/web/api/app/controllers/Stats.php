<?php
namespace HoneySens\app\controllers;

use HoneySens\app\services\StatsService;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Respect\Validation\Validator as V;

class Stats extends RESTResource {

    static function registerRoutes($api): void {
        $api->get('/year/{year:\d+}[/month/{month:\d+}[/division/{division:\d+}]]', [Stats::class, 'getStats']);
    }

    public function getStats(Request $request, Response $response, StatsService $service, int $year, ?int $month = null, ?int $division = null): Response {
        $this->assureAllowed('get');
        V::intVal()->between(1970, 2200)->check($year);
        if($month === 0) $month = null;
        if($division === 0) $division = null;
        V::nullable(V::intVal()->between(1, 12))->check($month);
        V::nullable(V::intVal())->check($division);
        $result = $service->getStats($this->getSessionUser(), $division, $year, $month);
        $response->getBody()->write(json_encode($result));
        return $response;
    }
}
