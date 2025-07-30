/**
 * Remove .button CSS class from every ion-button element
 * since outside styles for .button class from systemica page
 * cause unwanted side effects
 */

export default function() {

  const callback = () => {
    document.body.querySelectorAll('ion-button').forEach((btn) => {
      btn.classList.remove('button')
    })
  }

  const observer = new MutationObserver(callback);
  observer.observe(document.body, { childList: true, subtree: true });

}
