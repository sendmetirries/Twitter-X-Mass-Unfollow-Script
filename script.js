(() => {
  // Configurable variables
  const followsYouText = "Follows you"; // Change if your X language is not English
  const maxUnfollows = 200; // Increased to 200 as requested; monitor for rate limits
  const minDelay = 500; // 0.5-2 seconds random
  const maxDelay = 2000;

  // Selectors (unchanged)
  const userCellSelector = '[data-testid="UserCell"]';
  const unfollowButtonSelector = '[data-testid$="-unfollow"]';
  const confirmButtonSelector = '[data-testid="confirmationSheetConfirm"]';
  const followsYouSelector = '[data-testid="userFollowIndicator"]';
  const verifiedBadgeSelector = 'svg[aria-label^="Verified"]';

  let unfollowCount = 0;

  // Random delay function
  const randomDelay = () => Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;

  // Scroll function
  const scrollToBottom = () => {
    window.scrollTo(0, document.body.scrollHeight);
    console.log('Scrolled to load more...');
  };

  // Main logic
  const processUsers = async () => {
    const userCells = document.querySelectorAll(userCellSelector);
    for (const cell of userCells) {
      if (unfollowCount >= maxUnfollows) {
        console.log(`Reached max (${maxUnfollows}). Stopping.`);
        return;
      }

      // Skip if follows back
      const followsYou = cell.querySelector(followsYouSelector) || cell.textContent.includes(followsYouText);
      if (followsYou) {
        console.log('Skipping: Follows you.');
        continue;
      }

      // Skip verified/organizations
      const badge = cell.querySelector(verifiedBadgeSelector);
      if (badge) {
        console.log(`Skipping: Verified (${badge.getAttribute('aria-label') || 'badge'}).`);
        continue;
      }

      // Unfollow
      const unfollowBtn = cell.querySelector(unfollowButtonSelector);
      if (unfollowBtn) {
        unfollowBtn.click();
        await new Promise(resolve => setTimeout(resolve, randomDelay()));

        const confirmBtn = document.querySelector(confirmButtonSelector);
        if (confirmBtn) {
          confirmBtn.click();
          unfollowCount++;
          console.log(`Unfollowed: ${unfollowCount}.`);
          await new Promise(resolve => setTimeout(resolve, randomDelay()));
        }
      }
    }

    // Load more if needed
    if (userCells.length > 0 && unfollowCount < maxUnfollows) {
      scrollToBottom();
      await new Promise(resolve => setTimeout(resolve, randomDelay() * 2));
      processUsers();
    } else {
      console.log('Done.');
    }
  };

  console.log('Starting unfollow to 200...');
  processUsers();
})();