export default {
  fetch(request: Request) {
    const url = new URL(request.url)
    url.protocol = "https:"
    url.hostname = "carbon.style"
    url.port = ""
    return Response.redirect(url.toString(), 301)
  },
}
