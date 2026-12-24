import { useState } from "react";
import { nextState, worstState } from "../ci-state";
import { pullRequestDemo } from "../content";
import type { PullRequest } from "../content";
import { useEnhanced } from "../use-enhanced";

export function PullRequestDemo() {
  const enhanced = useEnhanced();
  const [pullRequests, setPullRequests] = useState<PullRequest[]>(pullRequestDemo.pullRequests);
  const worst = worstState(pullRequests.map((pullRequest) => pullRequest.state));

  function advance(number: number) {
    setPullRequests((current) =>
      current.map((pullRequest) =>
        pullRequest.number === number
          ? { ...pullRequest, state: nextState(pullRequest.state) }
          : pullRequest,
      ),
    );
  }

  return (
    <div className="panel-demo" role="group" aria-label="pr-panel demo">
      <div className="panel-bar">
        <span className="panel-indicator" role="status">
          <span key={worst} className="ci-dot" data-state={worst} aria-hidden="true" />
          PRs {pullRequests.length}
          <span className="visually-hidden">, worst CI state: {worst}</span>
        </span>
      </div>
      <ul className="panel-menu">
        {pullRequests.map((pullRequest) => (
          <li key={pullRequest.number}>
            <button type="button" disabled={!enhanced} onClick={() => advance(pullRequest.number)}>
              <span
                key={pullRequest.state}
                className="ci-dot"
                data-state={pullRequest.state}
                aria-hidden="true"
              />
              <span className="panel-title">
                <span className="meta">
                  {pullRequest.repository} #{pullRequest.number}
                </span>
                <span>{pullRequest.title}</span>
              </span>
              <span className="meta">{pullRequest.state}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="panel-hint">
        {enhanced && `${pullRequestDemo.hint} `}
        {pullRequestDemo.note}
      </p>
    </div>
  );
}
