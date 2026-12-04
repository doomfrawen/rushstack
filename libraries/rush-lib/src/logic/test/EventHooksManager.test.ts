// Copyright (c) Microsoft Corporation. All rights reserved. Licensed under the MIT license.
// See LICENSE in the project root for license information.

import { Event } from '../../api/EventHooks';
import { RushConfiguration } from '../../api/RushConfiguration';
import { Utilities } from '../../utilities/Utilities';
import { EventHooksManager } from '../EventHooksManager';

describe(EventHooksManager.name, () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each([false, true])('stops after a failed preRushBuild hook with debug=%s', (isDebug) => {
    const configuration: RushConfiguration = RushConfiguration.loadFromConfigurationFile(
      `${__dirname}/../../api/test/repo/rush-npm.json`
    );
    jest
      .spyOn(configuration.eventHooks, 'get')
      .mockReturnValue(['node -e "process.exit(7)"', 'node --version']);
    const executeHook = jest.spyOn(Utilities, 'executeLifecycleCommand');

    const manager: EventHooksManager = new EventHooksManager(configuration);
    expect(() => manager.handle(Event.preRushBuild, isDebug, false)).toThrow(/exit code 7/);
    expect(executeHook).toHaveBeenCalledTimes(1);
  });
});
